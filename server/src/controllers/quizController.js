import mongoose from 'mongoose';
import { Quiz } from '../models/Quiz.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockQuizzes, saveMockStore } from '../utils/mockStore.js';

export const getQuizzes = async (req, res) => {
  try {
    const { category, difficulty, includeAnswers } = req.query;
    const isAdmin = req.user?.role === 'admin' && includeAnswers === 'true';

    if (mongoose.connection.readyState !== 1) {
      if (isAdmin) {
        return res.json({ success: true, quizzes: mockQuizzes });
      }
      const sanitized = mockQuizzes.map((q) => {
        const copy = JSON.parse(JSON.stringify(q));
        copy.questions = copy.questions.map((ques) => {
          delete ques.correctAnswerIndex;
          return ques;
        });
        return copy;
      });
      return res.json({ success: true, quizzes: sanitized });
    }

    const query = {};
    if (!isAdmin) {
      query.publicationStatus = 'published';
    }

    if (category) query.categoryId = category;
    if (difficulty) query.difficulty = difficulty;

    let queryBuilder = Quiz.find(query).populate('categoryId', 'name slug icon');
    if (!isAdmin) {
      queryBuilder = queryBuilder.select('-questions.correctAnswerIndex');
    }
    const quizzes = await queryBuilder.sort({ createdAt: -1 });

    return res.json({ success: true, quizzes });

    return res.json({ success: true, quizzes });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getQuizById = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const q = mockQuizzes.find((quiz) => quiz._id === req.params.id);
      if (!q) return res.status(404).json({ success: false, message: 'Quiz not found.' });
      const copy = JSON.parse(JSON.stringify(q));
      if (!req.user || req.user.role !== 'admin') {
        copy.questions = copy.questions.map((qu) => {
          delete qu.correctAnswerIndex;
          return qu;
        });
      }
      return res.json({ success: true, quiz: copy });
    }

    const quiz = await Quiz.findById(req.params.id).populate('categoryId', 'name slug icon');
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    // If admin, return full with answers. If public, sanitize answers
    const isAdmin = req.user?.role === 'admin';
    const sanitized = quiz.toObject();

    if (!isAdmin) {
      sanitized.questions = sanitized.questions.map((q) => {
        const { correctAnswerIndex, ...rest } = q;
        return rest;
      });
    }

    return res.json({ success: true, quiz: sanitized });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const submitQuizAttempt = async (req, res) => {
  try {
    const { id } = req.params;
    const { answers } = req.body; // Array of selected option indices

    const targetQuiz =
      mongoose.connection.readyState !== 1
        ? mockQuizzes.find((q) => q._id === id)
        : await Quiz.findById(id);

    if (!targetQuiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({ success: false, message: 'Answers must be an array of chosen index numbers.' });
    }

    let score = 0;
    const totalQuestions = targetQuiz.questions.length;
    const detailedResults = targetQuiz.questions.map((question, idx) => {
      const userSelected = answers[idx];
      const isCorrect = userSelected === question.correctAnswerIndex;
      if (isCorrect) score++;

      return {
        questionId: question._id,
        userAnswer: userSelected,
        correctAnswer: question.correctAnswerIndex,
        isCorrect,
        explanation: question.explanation,
      };
    });

    return res.json({
      success: true,
      score,
      totalQuestions,
      percentage: Math.round((score / totalQuestions) * 100),
      detailedResults,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getMyQuizAttempts = async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.user._id })
      .populate('quizId', 'title difficulty')
      .sort({ completedAt: -1 });

    return res.json({ success: true, attempts });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createQuiz = async (req, res) => {
  try {
    const { title, description, categoryId, difficulty, questions } = req.body;

    if (!title?.en || !questions || questions.length === 0) {
      return res.status(400).json({ success: false, message: 'Title and at least one question are required.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const mockQuiz = {
        _id: `quiz_${Date.now()}`,
        title,
        description: description || { en: '', om: '', am: '' },
        categoryId: categoryId || null,
        difficulty: difficulty || 'beginner',
        questions,
        publicationStatus: 'published',
        createdBy: req.user,
        createdAt: new Date(),
      };
      mockQuizzes.unshift(mockQuiz);
      saveMockStore();
      return res.status(201).json({ success: true, quiz: mockQuiz });
    }

    const quiz = await Quiz.create({
      title,
      description: description || { en: '', om: '', am: '' },
      categoryId: categoryId || null,
      difficulty: difficulty || 'beginner',
      questions,
      publicationStatus: 'published',
      createdBy: mongoose.Types.ObjectId.isValid(req.user?._id) ? req.user._id : null,
    });

    mockQuizzes.unshift(quiz.toObject ? quiz.toObject() : quiz);
    saveMockStore();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'QUIZ_CREATE',
      targetCollection: 'quizzes',
      targetId: quiz._id,
      newValues: { title: quiz.title.en, difficulty: quiz.difficulty },
    });

    return res.status(201).json({ success: true, quiz });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, categoryId, difficulty, questions, publicationStatus } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const q = mockQuizzes.find((quiz) => quiz._id === id);
      if (!q) return res.status(404).json({ success: false, message: 'Quiz not found.' });
      if (title) q.title = title;
      if (description) q.description = description;
      if (categoryId !== undefined) q.categoryId = categoryId;
      if (difficulty) q.difficulty = difficulty;
      if (questions) q.questions = questions;
      if (publicationStatus) q.publicationStatus = publicationStatus;
      saveMockStore();
      return res.json({ success: true, message: 'Quiz updated successfully.', quiz: q });
    }

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    if (title) quiz.title = title;
    if (description) quiz.description = description;
    if (categoryId !== undefined) quiz.categoryId = categoryId || null;
    if (difficulty) quiz.difficulty = difficulty;
    if (questions) quiz.questions = questions;
    if (publicationStatus) quiz.publicationStatus = publicationStatus;

    await quiz.save();

    const qIdx = mockQuizzes.findIndex((m) => m._id?.toString() === id);
    if (qIdx !== -1) {
      mockQuizzes[qIdx] = quiz.toObject ? quiz.toObject() : quiz;
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'QUIZ_UPDATE',
      targetCollection: 'quizzes',
      targetId: quiz._id,
      newValues: { title: quiz.title.en, difficulty: quiz.difficulty },
    });

    return res.json({ success: true, message: 'Quiz updated successfully.', quiz });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const idx = mockQuizzes.findIndex((q) => q._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Quiz not found.' });
      mockQuizzes.splice(idx, 1);
      saveMockStore();
      return res.json({ success: true, message: 'Quiz deleted successfully.' });
    }

    const quiz = await Quiz.findByIdAndDelete(id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found.' });
    }

    const qIdx = mockQuizzes.findIndex((m) => m._id?.toString() === id);
    if (qIdx !== -1) {
      mockQuizzes.splice(qIdx, 1);
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'QUIZ_DELETE',
      targetCollection: 'quizzes',
      targetId: id,
    });

    return res.json({ success: true, message: 'Quiz deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
