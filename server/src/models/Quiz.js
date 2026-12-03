import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: multilingualSchema,
      required: true,
    },
    options: [
      {
        type: multilingualSchema,
        required: true,
      },
    ],
    correctAnswerIndex: {
      type: Number,
      required: true,
    },
    explanation: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
  },
  { _id: true }
);

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: multilingualSchema,
      required: true,
    },
    description: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
      index: true,
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
      index: true,
    },
    questions: [questionSchema],
    publicationStatus: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

export const Quiz = mongoose.model('Quiz', quizSchema);

