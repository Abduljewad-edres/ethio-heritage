import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Compass, Mail, Lock, User, UserPlus, AlertCircle, Shield, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRole = searchParams.get('role') || 'user';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [role, setRole] = useState(initialRole);
  const [academicSpecialization, setAcademicSpecialization] = useState('');
  const [affiliationInstitution, setAffiliationInstitution] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [motivationStatement, setMotivationStatement] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const data = await register({
        fullName,
        email,
        password,
        preferredLanguage,
        role,
        academicSpecialization,
        affiliationInstitution,
        yearsOfExperience: yearsOfExperience ? Number(yearsOfExperience) : 1,
        motivationStatement,
      });

      const userRole = data.user?.role;
      if (userRole === 'historian') navigate('/dashboard/historian');
      else if (userRole === 'institution') navigate('/dashboard/institution');
      else navigate('/dashboard/user');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #f59e0b, #b45309)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Compass size={28} color="#111827" />
          </div>
          <h1 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
            Join Heritage360
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Preserve and celebrate Ethiopian culture and historical memory
          </p>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {/* Role Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#e5e7eb' }}>
              Select Account Type
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setRole('user')}
                style={{
                  padding: '0.65rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'user' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'user' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'user' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <User size={16} style={{ margin: '0 auto 0.25rem' }} />
                Member
              </button>

              <button
                type="button"
                onClick={() => setRole('historian')}
                style={{
                  padding: '0.65rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'historian' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'historian' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'historian' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <Shield size={16} style={{ margin: '0 auto 0.25rem' }} />
                Historian
              </button>

              <button
                type="button"
                onClick={() => setRole('institution')}
                style={{
                  padding: '0.65rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'institution' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'institution' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'institution' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <Building2 size={16} style={{ margin: '0 auto 0.25rem' }} />
                Institution
              </button>
            </div>
          </div>

          {role === 'historian' && (
            <div
              style={{
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Shield size={15} /> Historian Verification Information
              </div>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                Historian accounts require administrator verification. Your application will appear directly in the admin review queue.
              </p>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: '#e5e7eb' }}>
                  Academic Specialization
                </label>
                <input
                  type="text"
                  value={academicSpecialization}
                  onChange={(e) => setAcademicSpecialization(e.target.value)}
                  placeholder="e.g. Ethiopian Medieval History & Archaeology"
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--bg-deep)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.82rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: '#e5e7eb' }}>
                  Institutional Affiliation / Research Body
                </label>
                <input
                  type="text"
                  value={affiliationInstitution}
                  onChange={(e) => setAffiliationInstitution(e.target.value)}
                  placeholder="e.g. Addis Ababa University or Independent Scholar"
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--bg-deep)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.82rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: '#e5e7eb' }}>
                    Years Exp.
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                    placeholder="e.g. 5"
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      background: 'var(--bg-deep)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      fontSize: '0.82rem',
                      outline: 'none',
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: '#e5e7eb' }}>
                    Statement of Intent / Bio
                  </label>
                  <input
                    type="text"
                    value={motivationStatement}
                    onChange={(e) => setMotivationStatement(e.target.value)}
                    placeholder="Brief background or research focus..."
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      background: 'var(--bg-deep)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      fontSize: '0.82rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
              Full Name
            </label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem' }}>
              <User size={16} color="var(--text-muted)" style={{ marginRight: '0.6rem' }} />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Abebe Bikila"
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
              Email Address
            </label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem' }}>
              <Mail size={16} color="var(--text-muted)" style={{ marginRight: '0.6rem' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="abebe@example.et"
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
              Password
            </label>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem' }}>
              <Lock size={16} color="var(--text-muted)" style={{ marginRight: '0.6rem' }} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
              Preferred Interface Language
            </label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-deep)',
                border: '1px solid var(--border-subtle)',
                color: '#fff',
                fontSize: '0.9rem',
              }}
            >
              <option value="en">English</option>
              <option value="om">Afaan Oromoo</option>
              <option value="am">አማርኛ (Amharic)</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            <UserPlus size={18} />
            <span>{loading ? 'Registering...' : t('register')}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>
            {t('login')}
          </Link>
        </div>
      </div>
    </div>
  );
}

