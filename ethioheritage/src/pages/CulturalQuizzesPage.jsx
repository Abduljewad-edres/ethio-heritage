import React, { useEffect, useState } from 'react';
import { HelpCircle, Award, CheckCircle2, XCircle, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function CulturalQuizzesPage() {
  const { language, localize, t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchQuizzes = async () => {
      setLoading(true);
      try {
        const res = await api.get('/quizzes');
        if (res.data?.quizzes) {
          setQuizzes(res.data.quizzes);
        }
      } catch (err) {
        console.error('Error loading quizzes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  const startQuiz = async (quizId) => {
    try {
      const res = await api.get(`/quizzes/${quizId}`);
      if (res.data?.quiz) {
        setActiveQuiz(res.data.quiz);
        setCurrentQuestionIndex(0);
        setSelectedAnswers(new Array(res.data.quiz.questions.length).fill(null));
        setResult(null);
      }
    } catch (err) {
      console.error('Error starting quiz:', err);
    }
  };

  const handleSelectOption = (optionIndex) => {
    const nextAnswers = [...selectedAnswers];
    nextAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(nextAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setSubmitting(true);
    try {
      const res = await api.post(`/quizzes/${activeQuiz._id}/attempts`, {
        answers: selectedAnswers,
      });
      if (res.data?.success) {
        setResult(res.data);
      }
    } catch (err) {
      console.error('Error submitting quiz attempt:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setActiveQuiz(null);
    setResult(null);
    setSelectedAnswers([]);
    setCurrentQuestionIndex(0);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '750px', marginBottom: '2.5rem' }}>
        <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
          Educational Knowledge & Trivia (FR-17)
        </div>
        <h1 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
          {t('quizTitle')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
          {t('quizSubtitle')}
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          {t('loading')}
        </div>
      ) : activeQuiz ? (
        /* Quiz Active Runner / Results */
        <div className="card-glass" style={{ maxWidth: '780px', margin: '0 auto', padding: '2.5rem' }}>
          {result ? (
            /* Results Screen */
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.15)',
                  border: '2px solid var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-primary)',
                }}
              >
                <Award size={42} />
              </div>

              <div>
                <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
                  {result.percentage >= 80 ? 'Master of Ethiopian Heritage!' : result.percentage >= 50 ? 'Cultural Scholar!' : 'Heritage Apprentice!'}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  You scored {result.score} out of {result.totalQuestions} ({result.percentage}%)
                </p>
              </div>

              {/* Detailed Breakdown */}
              <div style={{ width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                  Historical Explanations & Insights
                </h4>

                {result.detailedResults?.map((item, idx) => {
                  const q = activeQuiz.questions[idx];
                  const qText = localize(q?.questionText, 'Question');
                  const explanation = localize(item.explanation, '');

                  return (
                    <div
                      key={idx}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        background: item.isCorrect ? 'rgba(4, 120, 87, 0.1)' : 'rgba(185, 28, 28, 0.1)',
                        border: item.isCorrect ? '1px solid rgba(4, 120, 87, 0.3)' : '1px solid rgba(185, 28, 28, 0.3)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', fontWeight: 600, color: item.isCorrect ? '#34d399' : '#f87171' }}>
                        {item.isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        <span>Question {idx + 1}: {qText}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: '#d1d5db', lineHeight: 1.5 }}>
                        {explanation}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button onClick={() => startQuiz(activeQuiz._id)} className="btn btn-outline btn-sm">
                  <RotateCcw size={15} /> {t('retakeQuiz')}
                </button>
                <button onClick={resetQuiz} className="btn btn-primary btn-sm">
                  Browse Other Quizzes
                </button>
              </div>
            </div>
          ) : (
            /* Question Step Form */
            <div>
              {/* Progress Bar */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <span>{t('question')} {currentQuestionIndex + 1} of {activeQuiz.questions.length}</span>
                  <span className="badge badge-gold">{activeQuiz.difficulty}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--bg-deep)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #f59e0b, #047857)',
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>

              {/* Question Text */}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                {localize(activeQuiz.questions[currentQuestionIndex].questionText, 'Question')}
              </h3>

              {/* Options List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                {activeQuiz.questions[currentQuestionIndex].options.map((option, optIdx) => {
                  const optText = localize(option, 'Option');
                  const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '1rem 1.25rem',
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'left',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        background: isSelected ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-card)',
                        border: isSelected ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                        color: isSelected ? 'var(--gold-primary)' : '#fff',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          border: isSelected ? '6px solid var(--gold-primary)' : '2px solid var(--text-muted)',
                          flexShrink: 0,
                        }}
                      />
                      <span>{optText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" onClick={resetQuiz} className="btn btn-secondary btn-sm">
                  Cancel Quiz
                </button>

                <button
                  type="button"
                  disabled={selectedAnswers[currentQuestionIndex] === null || submitting}
                  onClick={handleNext}
                  className="btn btn-primary"
                >
                  <span>
                    {currentQuestionIndex === activeQuiz.questions.length - 1
                      ? t('seeResults')
                      : t('submitAnswer')}
                  </span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Catalog Grid */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
          {quizzes.map((q) => {
            const title = localize(q.title, 'Cultural Quiz');
            const desc = localize(q.description, '');

            return (
              <div key={q._id} className="card-glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-gold">{q.difficulty}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {q.questions?.length || 3} {t('questionsCount')}
                  </span>
                </div>

                <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff' }}>
                  {title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1 }}>
                  {desc}
                </p>

                <button
                  onClick={() => startQuiz(q._id)}
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                >
                  <Award size={16} />
                  <span>{t('startQuiz')}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

