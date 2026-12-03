import React, { useState, useEffect } from 'react';
import { Bookmark, User, Bell, Award, Shield, Save, CheckCircle2, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBookmarks } from '../../context/BookmarkContext';
import { useLanguage } from '../../context/LanguageContext';
import api from '../../services/api';
import HeritageCard from '../../components/common/HeritageCard';

export default function UserDashboard() {
  const { user, updateProfile } = useAuth();
  const { bookmarks, toggleBookmark } = useBookmarks();
  const { t, localize, changeLanguage } = useLanguage();

  const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks' | 'profile' | 'quizzes' | 'notifications' | 'apply'
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || 'en');
  const [bio, setBio] = useState(user?.bio || '');
  const [saving, setSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Historian application form state
  const [qualifications, setQualifications] = useState('');
  const [professionalBiography, setProfessionalBiography] = useState('');
  const [areasOfExpertise, setAreasOfExpertise] = useState('Aksumite Civilization, Oral Folklore');
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyError, setApplyError] = useState('');

  // Notifications state
  const [notifications, setNotifications] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [notifRes, attemptsRes] = await Promise.all([
          api.get('/notifications').catch(() => ({ data: { notifications: [] } })),
          api.get('/quizzes/attempts/my').catch(() => ({ data: { attempts: [] } })),
        ]);
        if (notifRes.data?.notifications) setNotifications(notifRes.data.notifications);
        if (attemptsRes.data?.attempts) setQuizAttempts(attemptsRes.data.attempts);
      } catch {
        // ignore
      }
    };
    fetchUserData();
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ fullName, preferredLanguage, bio });
      changeLanguage(preferredLanguage);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleHistorianApply = async (e) => {
    e.preventDefault();
    setApplyError('');
    try {
      await api.post('/historians/apply', {
        qualifications,
        professionalBiography,
        areasOfExpertise: areasOfExpertise.split(',').map((s) => s.trim()),
      });
      setApplySuccess(true);
    } catch (err) {
      setApplyError(err.response?.data?.message || 'Error submitting application.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Dashboard Top Header */}
      <div
        className="card-glass"
        style={{
          padding: '2rem',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f59e0b, #b45309)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: '#111827',
              overflow: 'hidden',
            }}
          >
            {user?.profileImage ? (
              <img src={user.profileImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              user?.fullName?.[0] || 'U'
            )}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff' }}>{user?.fullName}</h1>
              <span className="badge badge-gold">{user?.role}</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {user?.email} • Account: <span style={{ color: '#34d399' }}>{user?.accountStatus}</span>
            </div>
          </div>
        </div>

        {user?.role === 'user' && (
          <button onClick={() => setActiveTab('apply')} className="btn btn-outline btn-sm">
            <Shield size={16} /> Apply for Historian Verification
          </button>
        )}
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem', marginBottom: '2rem' }}>
        {[
          { key: 'bookmarks', label: 'Saved Collection', icon: Bookmark, count: bookmarks.length },
          { key: 'profile', label: 'Profile Settings', icon: User },
          { key: 'quizzes', label: 'Quiz History', icon: Award, count: quizAttempts.length },
          { key: 'notifications', label: 'Notifications', icon: Bell, count: notifications.length },
          ...(user?.role === 'user' ? [{ key: 'apply', label: 'Historian Application', icon: Shield }] : []),
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`btn btn-sm ${activeTab === tab.key ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)' }}
          >
            <tab.icon size={15} />
            {tab.label}
            {tab.count !== undefined && (
              <span
                style={{
                  background: activeTab === tab.key ? '#111827' : 'var(--bg-deep)',
                  color: activeTab === tab.key ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.72rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  marginLeft: '0.25rem',
                }}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab 1: Bookmarked Heritage */}
      {activeTab === 'bookmarks' && (
        <div>
          {bookmarks.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <Bookmark size={44} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Your Saved Collection is Empty
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Browse historical places, traditions, and oral histories to bookmark your personal discoveries.
              </p>
              <Link to="/explore" className="btn btn-primary btn-sm">
                Explore Heritage
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.75rem' }}>
              {bookmarks.map((rec) => (
                <HeritageCard key={rec._id || rec.id} record={rec} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Profile Settings */}
      {activeTab === 'profile' && (
        <div className="card-glass" style={{ maxWidth: '600px', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            Account Profile & Language
          </h3>

          {profileSuccess && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(4, 120, 87, 0.15)', border: '1px solid #047857', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} /> Profile updated successfully.
            </div>
          )}

          <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                Preferred Platform Language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
              >
                <option value="en">English</option>
                <option value="om">Afaan Oromoo</option>
                <option value="am">አማርኛ (Amharic)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                Bio & Cultural Interests
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share your interests in Ethiopian history, music, or traditions..."
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem', resize: 'vertical' }}
              />
            </div>

            <button type="submit" disabled={saving} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Quiz History */}
      {activeTab === 'quizzes' && (
        <div className="card-glass" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            Completed Cultural Quizzes
          </h3>

          {quizAttempts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              <p>You haven’t completed any quizzes yet.</p>
              <Link to="/quizzes" className="btn btn-outline btn-sm" style={{ marginTop: '1rem' }}>
                Take a Cultural Quiz
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {quizAttempts.map((attempt) => (
                <div
                  key={attempt._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    background: 'var(--bg-deep)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                      {localize(attempt.quizId?.title, 'Cultural Heritage Quiz')}
                    </h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Completed on {new Date(attempt.completedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--gold-primary)' }}>
                      {attempt.score} / {attempt.totalQuestions}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#34d399' }}>
                      {Math.round((attempt.score / attempt.totalQuestions) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Notifications */}
      {activeTab === 'notifications' && (
        <div className="card-glass" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            System Notifications
          </h3>

          {notifications.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              No notifications yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {notifications.map((n) => (
                <div
                  key={n._id}
                  style={{
                    padding: '1rem',
                    background: n.isRead ? 'var(--bg-deep)' : 'var(--bg-elevated)',
                    borderLeft: n.isRead ? '3px solid var(--border-subtle)' : '3px solid var(--gold-primary)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <strong style={{ fontSize: '0.95rem', color: '#fff' }}>{n.title}</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Apply as Historian */}
      {activeTab === 'apply' && (
        <div className="card-glass" style={{ maxWidth: '650px', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--gold-primary)' }}>
            Verified Historian Application (BR-02)
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            To protect historical accuracy, contributors must be verified before directly publishing heritage records. Submit your academic or cultural background for administrative review.
          </p>

          {applySuccess ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <CheckCircle2 size={44} color="#34d399" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Application Under Review</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Your credentials have been submitted to the Heritage360 admin council. You will receive an in-platform notification upon verification.
              </p>
            </div>
          ) : (
            <form onSubmit={handleHistorianApply} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {applyError && (
                <div style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.15)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
                  {applyError}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Academic / Traditional Qualifications
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. M.A. in African Archaeology, Addis Ababa University"
                  value={qualifications}
                  onChange={(e) => setQualifications(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Areas of Cultural Expertise (comma-separated)
                </label>
                <input
                  type="text"
                  required
                  value={areasOfExpertise}
                  onChange={(e) => setAreasOfExpertise(e.target.value)}
                  placeholder="Gadaa System, Lalibela Architecture, Ge'ez Manuscripts"
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Professional Biography & Research Summary
                </label>
                <textarea
                  rows={4}
                  required
                  value={professionalBiography}
                  onChange={(e) => setProfessionalBiography(e.target.value)}
                  placeholder="Describe your research, publications, or community eldership..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                <Shield size={16} /> Submit Historian Verification Request
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

