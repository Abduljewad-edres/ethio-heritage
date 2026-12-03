import React, { useEffect, useState } from 'react';
import { Mic, Volume2, ShieldCheck, MapPin, Calendar, BookOpen, Languages } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function StoriesPage() {
  const { language, localize, t } = useLanguage();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStory, setActiveStory] = useState(null);
  const [storyLang, setStoryLang] = useState(language);

  useEffect(() => {
    setStoryLang(language);
  }, [language]);

  useEffect(() => {
    const fetchStories = async () => {
      setLoading(true);
      try {
        const res = await api.get('/stories');
        if (res.data?.stories) {
          setStories(res.data.stories);
          if (res.data.stories.length > 0) {
            setActiveStory(res.data.stories[0]);
          }
        }
      } catch (err) {
        console.error('Error loading stories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStories();
  }, []);

  const activeTitle = activeStory?.title?.[storyLang] || activeStory?.title?.en || 'Oral Story';
  const activeText = activeStory?.storyText?.[storyLang] || activeStory?.storyText?.en || '';

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Page Header */}
      <div style={{ maxWidth: '750px', marginBottom: '2.5rem' }}>
        <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
          Living Oral Archive (FR-08)
        </div>
        <h1 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
          {t('stories')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.6 }}>
          Digitally preserving oral histories, elder memories, and community folklore with verified consent, respectful context, and trilingual transcripts.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          {t('loading')}
        </div>
      ) : stories.length === 0 ? (
        <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <Mic size={48} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No oral histories published yet</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(0, 2fr)', gap: '2rem' }}>
          {/* Story Selection List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Recorded Transcripts ({stories.length})
            </h3>

            {stories.map((s) => {
              const itemTitle = localize(s.title, 'Story');
              const isSelected = activeStory?._id === s._id;

              return (
                <div
                  key={s._id}
                  onClick={() => setActiveStory(s)}
                  className="card-glass"
                  style={{
                    padding: '1.25rem',
                    cursor: 'pointer',
                    borderLeft: isSelected ? '4px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                    background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Narrator: {s.narratorName}</span>
                    <span style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <ShieldCheck size={12} /> Consented
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: isSelected ? 'var(--gold-primary)' : '#fff', marginBottom: '0.4rem' }}>
                    {itemTitle}
                  </h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={12} /> {s.collectionLocation || 'Ethiopia'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Story Reader & Player */}
          {activeStory && (
            <div className="card-glass" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {/* Header with Language Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    <ShieldCheck size={14} /> Narrator Consent Verified (BR-08)
                  </div>
                  <h2 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                    {activeTitle}
                  </h2>
                </div>

                {/* Trilingual story transcript selector */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: 'var(--bg-deep)', padding: '0.2rem', borderRadius: 'var(--radius-full)' }}>
                  {[
                    { code: 'en', label: 'EN' },
                    { code: 'om', label: 'OM' },
                    { code: 'am', label: 'አማ' },
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setStoryLang(l.code)}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: storyLang === l.code ? '#111827' : 'var(--text-muted)',
                        background: storyLang === l.code ? 'var(--gold-primary)' : 'transparent',
                      }}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Narrator & Archive Metadata Box */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Narrator / Storyteller</span>
                  <strong style={{ color: '#fff' }}>{activeStory.narratorName}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Collection Location</span>
                  <strong style={{ color: '#fff' }}>{activeStory.collectionLocation || 'Ethiopia'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Archive Date</span>
                  <strong style={{ color: '#fff' }}>{new Date(activeStory.collectionDate).toLocaleDateString()}</strong>
                </div>
              </div>

              {/* Story Transcript Text */}
              <div style={{ fontSize: '1.05rem', color: '#e5e7eb', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
                {activeText || 'Translation pending for this story language.'}
              </div>

              {/* Source & Archival Notes */}
              {activeStory.sourceInformation && (
                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <strong>Source & Lineage:</strong> {activeStory.sourceInformation}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

