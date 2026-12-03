import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  Sparkles,
  Award,
  X,
  AlertCircle,
  CheckCircle2,
  Check,
  Plus,
} from 'lucide-react';
import api from '../../../services/api';

const QUIZ_PRESETS = [
  {
    name: 'Ethiopian Coffee & Buna Qalaa Rituals',
    title: {
      en: 'Ethiopian Coffee Traditions & Sacred Rituals',
      om: 'Qormaata Aadaa Bunaa fi Buna Qalaa',
      am: 'የኢትዮጵያ ባህላዊ የቡና አፈላል እና የቡና ቁርስ ፈተና',
    },
    description: {
      en: 'Test your knowledge on the birth of Arabica coffee, ceremony etiquette, and cultural rituals.',
      om: 'Waa’ee aadaa bunaa fi sirna buna qalaa qormaata dhiyaate.',
      am: 'ስለ ቡና አመጣጥ እና የቡና አፈላል ስርዓት ያለዎትን እውቀት ይፈትሹ።',
    },
    difficulty: 'beginner',
    questions: [
      {
        questionText: {
          en: 'What are the three traditional serving rounds of the Ethiopian coffee ceremony in order?',
          om: 'Marsaaleen buna aadaa sadan tartiibaan maal fa’i?',
          am: 'በባህላዊ የቡና አፈላል ስርዓት የሶስቱ ዙሮች ትክክለኛ ቅደም ተከተል ማን ነው?',
        },
        options: [
          { en: 'Abol, Tona, Bereka', om: 'Abol, Toonaa, Barakaa', am: 'አቦል፣ ቶና፣ በረካ' },
          { en: 'Buna, Jebena, Sini', om: 'Buna, Jabana, Siinii', am: 'ቡና፣ ጀበና፣ ሲኒ' },
          { en: 'Kaffa, Harar, Sidama', om: 'Kaafaa, Harar, Sidaamaa', am: 'ካፋ፣ ሐረር፣ ሲዳማ' },
          { en: 'Abol, Bereka, Tona', om: 'Abol, Barakaa, Toonaa', am: 'አቦል፣ በረካ፣ ቶና' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'Abol is the first and richest pour, Tona is the second round, and Bereka represents the blessing.',
        },
      },
      {
        questionText: {
          en: 'In Oromo tradition, what is "Buna Qalaa"?',
          om: 'Aadaa Oromoo keessatti "Buna Qalaan" maali?',
          am: 'በኦሮሞ ባህል "ቡና ቃላ" ምንድን ነው?',
        },
        options: [
          { en: 'Coffee roasted in fresh butter as a ceremonial blessing', om: 'Buna dhadhaan qalamee eebbifamu', am: 'በቅቤ ተለውሶ የሚዘጋጅ የበረከትና የምርቃት ባህላዊ ቡና' },
          { en: 'A cold coffee drink consumed at festivals', om: 'Dhugaatii buna qabbanaawaa', am: 'ቀዝቃዛ የቡና መጠጥ' },
          { en: 'Coffee tea brewed from dried coffee leaves', om: 'Shaayee baala bunaa irraa hojjatamu', am: 'ከቡና ቅጠል የሚዘጋጅ ሻይ' },
          { en: 'A type of wild civet coffee', om: 'Gosa buna bosonaa', am: 'የዱር ቡና አይነት' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'Buna Qalaa is whole coffee berries cooked in spiced butter and served to honor guests and bless sacred gatherings.',
        },
      },
    ],
  },
  {
    name: 'Historic Capitals & Monolithic Empires',
    title: {
      en: 'Historic Imperial Capitals & World Monuments',
      om: 'Magaalota Seenaa fi Siidaawwan Itoophiyaa',
      am: 'የጥንታዊ ኢትዮጵያ ታሪካዊ ከተሞችና ቅርሶች',
    },
    description: {
      en: 'Discover how much you know about Aksum, Roha (Lalibela), and Gondar.',
      om: 'Waa’ee Aksum, Laalliballaa fi Goondar beekumsa keessan qoraa.',
      am: 'ስለ አክሱም፣ ላሊበላ እና ጎንደር ታሪካዊ እውነታዎች ይወቁ።',
    },
    difficulty: 'intermediate',
    questions: [
      {
        questionText: {
          en: 'Which emperor established Fasil Ghebbi in Gondar as the permanent imperial capital in 1636?',
          om: 'Bara 1636tti Gimbii Faasil kan Goondaritti ijaarse mootii kami?',
          am: 'በ1636 ዓ.ም የፋሲል ግቢን የቋሚ መንግሥት መቀመጫ አድርጎ የመሠረተው ንጉሥ ማን ነው?',
        },
        options: [
          { en: 'Emperor Fasilides', om: 'Mootii Faasiiladas', am: 'አፄ ፋሲለደስ' },
          { en: 'Emperor Susenyos', om: 'Mootii Suusiniyoos', am: 'አፄ ሱስንዮስ' },
          { en: 'Emperor Tewodros II', om: 'Mootii Teewodroos II', am: 'ዳግማዊ አፄ ቴዎድሮስ' },
          { en: 'Emperor Yohannes IV', om: 'Mootii Yohaannis IV', am: 'አፄ ዮሐንስ አራተኛ' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'Emperor Fasilides ended the nomadic camp court era and founded Gondar as the imperial seat.',
        },
      },
      {
        questionText: {
          en: 'The colossal Northern Stelae in Aksum were carved from single blocks of which stone?',
          om: 'Siidaawwan gurguddoon Aksum dhagaa kam irraa qotaman?',
          am: 'ግዙፎቹ የአክሱም ሀውልቶች ከአንድ ወጥ ከሆነ ከምን ዓይነት ድንጋይ ተፈለፈሉ?',
        },
        options: [
          { en: 'Pure Nepheline Granite', om: 'Dhagaa Granite', am: 'ከግራናይት ድንጋይ' },
          { en: 'Volcanic Sandstone', om: 'Dhagaa Sandstone', am: 'ከአሸዋ ድንጋይ' },
          { en: 'Limestone', om: 'Dhagaa Limestone', am: 'ከኖራ ድንጋይ' },
          { en: 'White Marble', om: 'Dhagaa Maarbiilii', am: 'ከእብነ በረድ' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'The ancient Aksumite engineers quarried tough nepheline syenite granite from hills miles away and carved them with precision.',
        },
      },
    ],
  },
];

export default function AdminQuizzesManager() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);

  // Quiz Form states
  const [titleEn, setTitleEn] = useState('');
  const [titleOm, setTitleOm] = useState('');
  const [titleAm, setTitleAm] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descOm, setDescOm] = useState('');
  const [descAm, setDescAm] = useState('');
  const [difficulty, setDifficulty] = useState('beginner');
  const [questions, setQuestions] = useState([
    {
      questionText: { en: '', om: '', am: '' },
      options: [
        { en: '', om: '', am: '' },
        { en: '', om: '', am: '' },
        { en: '', om: '', am: '' },
        { en: '', om: '', am: '' },
      ],
      correctAnswerIndex: 0,
      explanation: { en: '' },
    },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchQuizzes = async () => {
    setLoading(true);
    try {
      const res = await api.get('/quizzes?includeAnswers=true');
      if (res.data?.quizzes) {
        setQuizzes(res.data.quizzes);
      }
    } catch (err) {
      console.error('Error fetching quizzes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const openAddModal = () => {
    setEditingQuiz(null);
    setTitleEn('');
    setTitleOm('');
    setTitleAm('');
    setDescEn('');
    setDescOm('');
    setDescAm('');
    setDifficulty('beginner');
    setQuestions([
      {
        questionText: { en: '', om: '', am: '' },
        options: [
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
        ],
        correctAnswerIndex: 0,
        explanation: { en: '' },
      },
    ]);
    setErrorMsg('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const openEditModal = (quiz) => {
    setEditingQuiz(quiz);
    setTitleEn(quiz.title?.en || (typeof quiz.title === 'string' ? quiz.title : ''));
    setTitleOm(quiz.title?.om || '');
    setTitleAm(quiz.title?.am || '');
    setDescEn(quiz.description?.en || (typeof quiz.description === 'string' ? quiz.description : ''));
    setDescOm(quiz.description?.om || '');
    setDescAm(quiz.description?.am || '');
    setDifficulty(quiz.difficulty || 'beginner');

    if (Array.isArray(quiz.questions) && quiz.questions.length > 0) {
      setQuestions(
        quiz.questions.map((q) => ({
          questionText: typeof q.questionText === 'object' ? q.questionText : { en: q.questionText || '', om: '', am: '' },
          options: Array.isArray(q.options)
            ? q.options.map((opt) => (typeof opt === 'object' ? opt : { en: opt || '', om: '', am: '' }))
            : [
                { en: '', om: '', am: '' },
                { en: '', om: '', am: '' },
                { en: '', om: '', am: '' },
                { en: '', om: '', am: '' },
              ],
          correctAnswerIndex: Number(q.correctAnswerIndex) || 0,
          explanation: typeof q.explanation === 'object' ? q.explanation : { en: q.explanation || '' },
        }))
      );
    }
    setErrorMsg('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const applyPreset = (preset) => {
    setTitleEn(preset.title.en);
    setTitleOm(preset.title.om);
    setTitleAm(preset.title.am);
    setDescEn(preset.description.en);
    setDescOm(preset.description.om);
    setDescAm(preset.description.am);
    setDifficulty(preset.difficulty);
    setQuestions(preset.questions);
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        questionText: { en: '', om: '', am: '' },
        options: [
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
          { en: '', om: '', am: '' },
        ],
        correctAnswerIndex: 0,
        explanation: { en: '' },
      },
    ]);
  };

  const handleRemoveQuestion = (idx) => {
    if (questions.length <= 1) {
      alert('A quiz must contain at least one question.');
      return;
    }
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleQuestionChange = (qIdx, field, value) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIdx] = {
        ...copy[qIdx],
        [field]: value,
      };
      return copy;
    });
  };

  const handleOptionChange = (qIdx, optIdx, lang, value) => {
    setQuestions((prev) => {
      const copy = [...prev];
      const q = { ...copy[qIdx] };
      const opts = [...q.options];
      opts[optIdx] = {
        ...opts[optIdx],
        [lang]: value,
      };
      q.options = opts;
      copy[qIdx] = q;
      return copy;
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!titleEn.trim()) {
      setErrorMsg('Quiz Title (English) is required.');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText?.en?.trim()) {
        setErrorMsg(`Question #${i + 1} is missing the English question text.`);
        return;
      }
      if (!q.options?.[0]?.en?.trim() || !q.options?.[1]?.en?.trim()) {
        setErrorMsg(`Question #${i + 1} must have at least 2 non-empty options.`);
        return;
      }
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        title: { en: titleEn.trim(), om: titleOm.trim(), am: titleAm.trim() },
        description: { en: descEn.trim(), om: descOm.trim(), am: descAm.trim() },
        difficulty,
        questions,
        publicationStatus: 'published',
      };

      if (editingQuiz) {
        await api.put(`/quizzes/${editingQuiz._id || editingQuiz.id}`, payload);
        setSuccessMsg('Cultural Quiz updated successfully and synced to public page!');
      } else {
        await api.post('/quizzes', payload);
        setSuccessMsg('New Cultural Quiz published successfully and is now active on /quizzes!');
      }

      fetchQuizzes();
      setTimeout(() => {
        setModalOpen(false);
        setSuccessMsg('');
      }, 1500);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error saving quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this cultural quiz?')) return;
    try {
      await api.delete(`/quizzes/${id}`);
      fetchQuizzes();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting quiz.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Banner */}
      <div className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>
            <HelpCircle size={16} /> Interactive Knowledge & Educational Quizzes (SRS 1.3)
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0' }}>
            Cultural Quizzes Management
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Create and edit interactive cultural trivia questions, answer keys, and historical explanations. Total: <strong>{quizzes.length}</strong> quizzes.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href="/quizzes"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <ExternalLink size={14} /> Preview Public /quizzes Page
          </a>
          <button onClick={openAddModal} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <PlusCircle size={15} /> + Add New Cultural Quiz
          </button>
        </div>
      </div>

      {/* Quizzes List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading cultural quizzes...
        </div>
      ) : quizzes.length === 0 ? (
        <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Award size={40} color="var(--gold-primary)" style={{ margin: '0 auto 1rem', opacity: 0.6 }} />
          <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.5rem' }}>No Quizzes Published Yet</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
            Add trivia challenges to test visitors on Ethiopian heritage.
          </p>
          <button onClick={openAddModal} className="btn btn-primary btn-sm">
            + Create First Quiz
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {quizzes.map((quiz) => {
            const title = quiz.title?.en || (typeof quiz.title === 'string' ? quiz.title : 'Cultural Quiz');
            const desc = quiz.description?.en || (typeof quiz.description === 'string' ? quiz.description : '');
            const qCount = Array.isArray(quiz.questions) ? quiz.questions.length : 0;
            return (
              <div key={quiz._id || quiz.id} className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span className={`badge ${quiz.difficulty === 'advanced' ? 'badge-gold' : 'badge-emerald'}`} style={{ textTransform: 'capitalize' }}>
                      {quiz.difficulty || 'beginner'}
                    </span>
                    <span className="badge badge-gold" style={{ fontSize: '0.75rem' }}>
                      {qCount} {qCount === 1 ? 'Question' : 'Questions'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem', lineHeight: 1.35 }}>
                    {title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                    {desc || 'Test your knowledge on Ethiopian historical heritage.'}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                  <button onClick={() => openEditModal(quiz)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}>
                    <Edit3 size={13} /> Edit Quiz
                  </button>
                  <button onClick={() => handleDelete(quiz._id || quiz.id)} className="btn btn-sm" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem', background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Quiz Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(5, 7, 12, 0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div className="card-glass" style={{ width: '100%', maxWidth: '880px', maxHeight: '92vh', overflowY: 'auto', padding: '2rem', background: '#0e121b', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HelpCircle size={20} color="var(--gold-primary)" />
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  {editingQuiz ? 'Edit Cultural Quiz & Questions' : 'Create New Cultural Quiz (SRS 1.3)'}
                </h3>
              </div>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Presets */}
            {!editingQuiz && (
              <div style={{ background: 'rgba(217, 119, 6, 0.08)', border: '1px solid rgba(217, 119, 6, 0.25)', borderRadius: 'var(--radius-sm)', padding: '0.85rem 1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-primary)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                  <Sparkles size={14} /> 1-Click Quiz Presets
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {QUIZ_PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.78rem', padding: '0.3rem 0.65rem' }}
                    >
                      🎯 {p.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            {successMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid #34d399', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} /> {successMsg}
              </div>
            )}

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Quiz Titles & Difficulty */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Quiz Title (English) <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="e.g. Ethiopian Living Heritage & Folk Traditions"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="beginner">Beginner (Foundational)</option>
                    <option value="intermediate">Intermediate (Scholarly)</option>
                    <option value="advanced">Advanced (Archival Expert)</option>
                  </select>
                </div>
              </div>

              {/* Multilingual Titles OM & AM */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Quiz Title (Afaan Oromoo)
                  </label>
                  <input
                    type="text"
                    value={titleOm}
                    onChange={(e) => setTitleOm(e.target.value)}
                    placeholder="Mata Duree Qormaataa"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Quiz Title (Amharic)
                  </label>
                  <input
                    type="text"
                    value={titleAm}
                    onChange={(e) => setTitleAm(e.target.value)}
                    placeholder="የፈተናው ርዕስ በአማርኛ"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Educational Overview / Description (English)
                </label>
                <textarea
                  rows={2}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  placeholder="Explain what the learner will discover..."
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              {/* Dynamic Questions Builder */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <HelpCircle size={17} color="var(--gold-primary)" />
                    Interactive Questions ({questions.length})
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}
                  >
                    <Plus size={14} /> + Add Question
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {questions.map((q, qIdx) => (
                    <div
                      key={qIdx}
                      style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '1.25rem',
                        position: 'relative',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span className="badge badge-gold" style={{ fontSize: '0.75rem' }}>
                          Question #{qIdx + 1}
                        </span>
                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveQuestion(qIdx)}
                            style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                          >
                            <Trash2 size={13} /> Remove Question
                          </button>
                        )}
                      </div>

                      {/* Question Text */}
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.3rem' }}>
                          Question Prompt (English) <span style={{ color: '#ef4444' }}>*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={q.questionText?.en || ''}
                          onChange={(e) =>
                            handleQuestionChange(qIdx, 'questionText', {
                              ...q.questionText,
                              en: e.target.value,
                            })
                          }
                          placeholder="e.g. Which ancient dynasty carved the monolithic rock churches of Roha?"
                          style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                        />
                      </div>

                      {/* 4 Options Grid */}
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.4rem' }}>
                          Options (Select the radio button for the CORRECT answer):
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                          {q.options.map((opt, optIdx) => (
                            <div
                              key={optIdx}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: q.correctAnswerIndex === optIdx ? 'rgba(52, 211, 153, 0.1)' : 'var(--bg-deep)',
                                border: q.correctAnswerIndex === optIdx ? '1px solid #34d399' : '1px solid var(--border-subtle)',
                                borderRadius: 'var(--radius-sm)',
                                padding: '0.4rem 0.65rem',
                              }}
                            >
                              <input
                                type="radio"
                                name={`correct_answer_${qIdx}`}
                                checked={q.correctAnswerIndex === optIdx}
                                onChange={() => handleQuestionChange(qIdx, 'correctAnswerIndex', optIdx)}
                                style={{ accentColor: '#34d399', cursor: 'pointer' }}
                              />
                              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                                {String.fromCharCode(65 + optIdx)}:
                              </span>
                              <input
                                type="text"
                                required
                                value={opt?.en || ''}
                                onChange={(e) => handleOptionChange(qIdx, optIdx, 'en', e.target.value)}
                                placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.85rem' }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Explanation */}
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.3rem' }}>
                          Historical Context / Explanation (Shown to user after answering)
                        </label>
                        <input
                          type="text"
                          value={q.explanation?.en || ''}
                          onChange={(e) =>
                            handleQuestionChange(qIdx, 'explanation', {
                              ...q.explanation,
                              en: e.target.value,
                            })
                          }
                          placeholder="e.g. King Lalibela ruled during the Zagwe Dynasty in the 12th century..."
                          style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.82rem' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary">
                  {submitting ? 'Saving Quiz...' : editingQuiz ? 'Update Quiz' : 'Publish Quiz to /quizzes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

