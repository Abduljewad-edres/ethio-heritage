import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Bookmark,
  Languages,
  User,
  LogOut,
  Menu,
  X,
  Shield,
  BookOpen,
  Eye,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useBookmarks } from '../../context/BookmarkContext';

export default function Navbar() {
  const { language, changeLanguage, t } = useLanguage();
  const { user, isAuthenticated, isAdmin, isHistorian, isInstitution, logout } = useAuth();
  const { bookmarkCount } = useBookmarks();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/explore', label: t('explore') },
    { to: '/category/historical-places', label: t('historicalPlaces') },
    { to: '/category/cultures-traditions', label: t('cultures') },
    { to: '/category/food-coffee', label: t('foodCoffee') },
    { to: '/category/music-arts', label: t('musicArts') },
    { to: '/category/festivals', label: t('festivals') },
    { to: '/stories', label: t('stories') },
    { to: '/category/languages-literature', label: t('languagesLit') },
    { to: '/map', label: t('interactiveMap'), icon: MapPin },
    { to: '/virtual-tours', label: t('virtualTours'), icon: Eye, highlight: true },
    { to: '/quizzes', label: t('quizzes'), icon: HelpCircle },
  ];

  const getDashboardPath = () => {
    if (isAdmin) return '/dashboard/admin';
    if (isHistorian) return '/dashboard/historian';
    if (isInstitution) return '/dashboard/institution';
    return '/dashboard/user';
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, background: 'rgba(13, 15, 20, 0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-subtle)' }}>
      {/* Top micro banner */}
      <div style={{ background: 'linear-gradient(90deg, #047857 0%, #f59e0b 50%, #b91c1c 100%)', height: '3px' }} />

      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'linear-gradient(135deg, #f59e0b, #b45309)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(245, 158, 11, 0.4)' }}>
            <Compass size={24} color="#111827" />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ color: '#fff' }}>HERITAGE</span>
              <span style={{ color: 'var(--gold-primary)' }}>360</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Ethiopian Cultural Explorer
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.25rem' }} className="desktop-nav">
          <Link
            to="/explore"
            style={{
              fontSize: '0.92rem',
              fontWeight: 500,
              color: location.pathname === '/explore' ? 'var(--gold-primary)' : 'var(--text-main)',
              transition: 'color 0.2s',
            }}
          >
            {t('explore')}
          </Link>
          <Link
            to="/map"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.92rem',
              fontWeight: 500,
              color: location.pathname === '/map' ? 'var(--gold-primary)' : 'var(--text-main)',
            }}
          >
            <MapPin size={16} />
            {t('interactiveMap')}
          </Link>
          <Link
            to="/virtual-tours"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.92rem',
              fontWeight: 600,
              color: '#34d399',
              background: 'rgba(52, 211, 153, 0.12)',
              padding: '0.3rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(52, 211, 153, 0.3)',
            }}
          >
            <Eye size={16} />
            {t('virtualTours')}
          </Link>
          <Link
            to="/stories"
            style={{
              fontSize: '0.92rem',
              fontWeight: 500,
              color: location.pathname === '/stories' ? 'var(--gold-primary)' : 'var(--text-main)',
            }}
          >
            {t('stories')}
          </Link>
          <Link
            to="/quizzes"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.92rem',
              fontWeight: 500,
              color: location.pathname === '/quizzes' ? 'var(--gold-primary)' : 'var(--text-main)',
            }}
          >
            <HelpCircle size={16} />
            {t('quizzes')}
          </Link>
        </nav>

        {/* Right Action Tools: Language Switcher, Bookmarks, User / Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Trilingual Language Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-card)', padding: '0.2rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-subtle)' }}>
            <Languages size={15} style={{ margin: '0 0.4rem', color: 'var(--gold-primary)' }} />
            {[
              { code: 'en', label: 'EN' },
              { code: 'om', label: 'OM' },
              { code: 'am', label: 'አማ' },
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                style={{
                  padding: '0.25rem 0.55rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: language === lang.code ? '#111827' : 'var(--text-muted)',
                  background: language === lang.code ? 'var(--gold-primary)' : 'transparent',
                  transition: 'all 0.2s',
                }}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Bookmarks Counter Button */}
          <Link
            to="/dashboard/user"
            title={t('bookmarks')}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: bookmarkCount > 0 ? 'var(--gold-primary)' : 'var(--text-muted)',
            }}
          >
            <Bookmark size={18} />
            {bookmarkCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--red-terracotta)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {bookmarkCount}
              </span>
            )}
          </Link>

          {/* Auth State & Dropdown */}
          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'var(--bg-card)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-gold)',
                  color: 'var(--text-main)',
                }}
              >
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'var(--gold-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    overflow: 'hidden',
                  }}
                >
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    user?.fullName?.[0]?.toUpperCase() || 'U'
                  )}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.fullName?.split(' ')[0]}
                </span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </button>

              {/* User Dropdown Menu */}
              {userDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '45px',
                    width: '220px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-gold)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-card)',
                    padding: '0.5rem',
                    zIndex: 2000,
                  }}
                >
                  <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.5rem' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{user?.fullName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                    <span className="badge badge-gold" style={{ marginTop: '0.35rem', fontSize: '0.65rem' }}>
                      {user?.role}
                    </span>
                  </div>

                  <Link
                    to={getDashboardPath()}
                    onClick={() => setUserDropdownOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem',
                      color: 'var(--text-main)',
                    }}
                  >
                    <Shield size={16} color="var(--gold-primary)" />
                    {isAdmin ? t('adminDashboard') : isHistorian ? t('historianDashboard') : isInstitution ? t('institutionDashboard') : t('userDashboard')}
                  </Link>

                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem',
                      color: '#f87171',
                      marginTop: '0.25rem',
                    }}
                  >
                    <LogOut size={16} />
                    {t('logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">
                {t('login')}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t('register')}
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.4rem', color: 'var(--text-main)' }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.95rem',
                padding: '0.4rem 0',
                color: location.pathname === link.to ? 'var(--gold-primary)' : 'var(--text-main)',
              }}
            >
              {link.icon && <link.icon size={18} />}
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}

