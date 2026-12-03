import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Search,
  MapPin,
  Eye,
  BookOpen,
  Coffee,
  Music,
  Users,
  Calendar,
  Brush,
  Mic,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  Globe,
  Landmark,
  History,
  CheckCircle2,
  Quote,
  Radio,
} from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import HeritageCard from '../components/common/HeritageCard';
import PanoramaViewer from '../components/virtual/PanoramaViewer';

export default function HomePage() {
  const { t, localize } = useLanguage();
  const navigate = useNavigate();
  const [featuredRecords, setFeaturedRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [virtualTours, setVirtualTours] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featRes, catRes, toursRes] = await Promise.all([
          api.get('/heritage/featured').catch(() => ({ data: { records: [] } })),
          api.get('/categories').catch(() => ({ data: { categories: [] } })),
          api.get('/virtual-tours').catch(() => ({ data: { virtualTours: [] } })),
        ]);
        if (featRes.data?.records) setFeaturedRecords(featRes.data.records);
        if (catRes.data?.categories) setCategories(catRes.data.categories);
        if (toursRes.data?.virtualTours) setVirtualTours(toursRes.data.virtualTours);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const handleQuickTag = (tag) => {
    navigate(`/explore?search=${encodeURIComponent(tag)}`);
  };

  const getCategoryMeta = (slug) => {
    switch (slug) {
      case 'historical-places':
        return {
          icon: Landmark,
          color: '#f59e0b',
          glow: 'rgba(245, 158, 11, 0.25)',
          bg: 'rgba(245, 158, 11, 0.12)',
          tag: 'Ancient Monoliths',
        };
      case 'cultures-traditions':
        return {
          icon: Users,
          color: '#10b981',
          glow: 'rgba(16, 185, 129, 0.25)',
          bg: 'rgba(16, 185, 129, 0.12)',
          tag: 'Living Customs',
        };
      case 'food-coffee':
        return {
          icon: Coffee,
          color: '#f97316',
          glow: 'rgba(249, 115, 22, 0.25)',
          bg: 'rgba(249, 115, 22, 0.12)',
          tag: 'Ceremonial Roasts',
        };
      case 'music-arts':
        return {
          icon: Music,
          color: '#ec4899',
          glow: 'rgba(236, 72, 153, 0.25)',
          bg: 'rgba(236, 72, 153, 0.12)',
          tag: 'Instruments & Dances',
        };
      case 'festivals':
        return {
          icon: Calendar,
          color: '#eab308',
          glow: 'rgba(234, 179, 8, 0.25)',
          bg: 'rgba(234, 179, 8, 0.12)',
          tag: 'Sacred Celebrations',
        };
      case 'arts-crafts':
        return {
          icon: Brush,
          color: '#06b6d4',
          glow: 'rgba(6, 182, 212, 0.25)',
          bg: 'rgba(6, 182, 212, 0.12)',
          tag: 'Weaving & Pottery',
        };
      case 'languages-literature':
        return {
          icon: BookOpen,
          color: '#8b5cf6',
          glow: 'rgba(139, 92, 246, 0.25)',
          bg: 'rgba(139, 92, 246, 0.12)',
          tag: 'Ge’ez & Manuscripts',
        };
      case 'oral-history':
        return {
          icon: Mic,
          color: '#3b82f6',
          glow: 'rgba(59, 130, 246, 0.25)',
          bg: 'rgba(59, 130, 246, 0.12)',
          tag: 'Elder Storytellers',
        };
      default:
        return {
          icon: Compass,
          color: '#f59e0b',
          glow: 'rgba(245, 158, 11, 0.25)',
          bg: 'rgba(245, 158, 11, 0.12)',
          tag: 'Heritage Explorer',
        };
    }
  };

  const filteredFeatured = featuredRecords.filter((record) => {
    if (!record) return false;
    if (selectedFilter === 'all') return true;
    if (record.recordType === selectedFilter) return true;
    const catSlug = typeof record.categoryId === 'object' ? record.categoryId?.slug : record.categoryId;
    if (catSlug === selectedFilter) return true;
    return false;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
      {/* 1. HERO BANNER */}
      <section
        style={{
          position: 'relative',
          minHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage:
            'radial-gradient(circle at 50% 25%, rgba(245, 158, 11, 0.12) 0%, rgba(13, 15, 20, 0.75) 55%, rgba(13, 15, 20, 0.98) 100%), url(https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1920&auto=format&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textAlign: 'center',
          padding: '5rem 1.5rem 4rem',
          overflow: 'hidden',
        }}
      >
        {/* Ambient Glow Orb */}
        <div className="hero-glow-bg" />

        <div className="container" style={{ maxWidth: '960px', zIndex: 2, position: 'relative' }}>
          {/* Tagline Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'rgba(20, 24, 34, 0.85)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              padding: '0.45rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              marginBottom: '1.75rem',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
            }}
          >
            <Sparkles size={16} color="var(--gold-primary)" />
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--gold-primary)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Cradle of Civilization • Ethiopian Cultural Heritage Hub
            </span>
          </div>

          {/* Monumental Headline */}
          <h1
            className="font-display text-gradient-gold"
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              marginBottom: '1.4rem',
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.8)',
            }}
          >
            {t('heroTagline')}
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
              color: '#e5e7eb',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
              maxWidth: '820px',
              margin: '0 auto 2.5rem',
              textShadow: '0 2px 8px rgba(0,0,0,0.7)',
            }}
          >
            {t('heroSubtitle')}
          </p>

          {/* Luxury Search Bar */}
          <form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              alignItems: 'center',
              maxWidth: '680px',
              margin: '0 auto 1.5rem',
              background: 'rgba(20, 24, 34, 0.94)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-gold)',
              borderRadius: 'var(--radius-full)',
              padding: '0.45rem 0.65rem 0.45rem 1.6rem',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.65), 0 0 25px rgba(245, 158, 11, 0.15)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            }}
          >
            <Search size={22} color="var(--gold-primary)" style={{ flexShrink: 0, marginRight: '0.85rem' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '1.02rem',
              }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '0.75rem 1.65rem',
                fontSize: '0.92rem',
                letterSpacing: '0.02em',
              }}
            >
              <span>{t('startExploring')}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Quick Trending Searches */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>Popular:</span>
            {['Lalibela', 'Timket', 'Coffee Ceremony', 'Harar Jugol', 'Fasil Ghebbi', 'Axum'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleQuickTag(tag)}
                className="tag-pill"
              >
                <span>{tag}</span>
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.25rem' }}>
            <Link to="/map" className="btn btn-secondary" style={{ padding: '0.8rem 1.6rem' }}>
              <MapPin size={19} color="var(--gold-primary)" />
              <span>{t('viewInteractiveMap')}</span>
            </Link>
            <Link to="/virtual-tours" className="btn btn-outline" style={{ padding: '0.8rem 1.6rem' }}>
              <Eye size={19} />
              <span>{t('takeVirtualTour')}</span>
            </Link>
          </div>
        </div>

        {/* 2. HERITAGE IMPACT METRICS STRIP */}
        <div
          className="container"
          style={{
            marginTop: '3.5rem',
            zIndex: 2,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1.25rem',
              maxWidth: '1080px',
              margin: '0 auto',
            }}
          >
            <div className="stat-card-glass">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <History size={22} color="var(--gold-primary)" />
                <span className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                  3,000+
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', fontWeight: 600, textTransform: 'uppercase' }}>
                Years Recorded
              </p>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>From D'mt & Axum to modern day</span>
            </div>

            <div className="stat-card-glass">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <Landmark size={22} color="#34d399" />
                <span className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                  9+
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#34d399', fontWeight: 600, textTransform: 'uppercase' }}>
                UNESCO Treasures
              </p>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>World Heritage Sites & Intangible</span>
            </div>

            <div className="stat-card-glass">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <Globe size={22} color="#60a5fa" />
                <span className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                  80+
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#60a5fa', fontWeight: 600, textTransform: 'uppercase' }}>
                Living Traditions
              </p>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Languages, customs & celebrations</span>
            </div>

            <div className="stat-card-glass">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <CheckCircle2 size={22} color="#f472b6" />
                <span className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                  100%
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#f472b6', fontWeight: 600, textTransform: 'uppercase' }}>
                Verified Sources
              </p>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Reviewed by historians & museums</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED HERITAGE SHOWCASE WITH INSTANT FILTERS */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2rem',
            gap: '1.5rem',
          }}
        >
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '0.65rem' }}>
              <Sparkles size={13} />
              <span>Curated Collections</span>
            </div>
            <h2 className="font-display text-gradient-gold" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
              {t('featuredHeritage')}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '600px' }}>
              {t('featuredSubtitle')}
            </p>
          </div>

          <Link to="/explore" className="btn btn-secondary btn-sm" style={{ padding: '0.65rem 1.25rem' }}>
            <span>{t('startExploring')}</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Instant Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '2.5rem',
            paddingBottom: '0.5rem',
          }}
        >
          {[
            { id: 'all', label: 'All Heritages' },
            { id: 'historical_site', label: 'Historical Places' },
            { id: 'culture_tradition', label: 'Cultures & Traditions' },
            { id: 'food_coffee', label: 'Food & Coffee' },
            { id: 'music_arts', label: 'Music & Arts' },
            { id: 'festival', label: 'Festivals' },
            { id: 'oral_history', label: 'Oral Histories' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`filter-pill ${selectedFilter === tab.id ? 'active' : ''}`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <div className="badge badge-gold" style={{ marginBottom: '1rem' }}>Loading Collections...</div>
            <p>{t('loading')}</p>
          </div>
        ) : filteredFeatured.length === 0 ? (
          <div
            className="card-glass"
            style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}
          >
            <Compass size={40} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>No heritages found in this tab</h3>
            <p style={{ maxWidth: '420px', margin: '0 auto 1.5rem' }}>
              Explore other categories or visit the comprehensive explorer catalog.
            </p>
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className="btn btn-secondary btn-sm"
            >
              Reset to All Heritages
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {filteredFeatured.slice(0, 6).map((record) => (
              <HeritageCard key={record._id || record.id || record.slug} record={record} />
            ))}
          </div>
        )}
      </section>

      {/* TIBEB DECORATIVE DIVIDER */}
      <div className="container">
        <div className="tibeb-divider" />
      </div>

      {/* 4. CULTURAL DOMAINS TAXONOMY GRID */}
      <section className="container">
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
          <div className="badge badge-green" style={{ marginBottom: '0.75rem' }}>
            Comprehensive Taxonomy
          </div>
          <h2 className="font-display text-gradient-gold" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
            {t('exploreCategories')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
            {t('categoriesSubtitle')}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {categories.map((cat) => {
            const meta = getCategoryMeta(cat.slug);
            const Icon = meta.icon;
            const title = localize(cat.name, cat.slug);
            const desc = localize(cat.description, '');

            return (
              <Link
                key={cat._id || cat.slug}
                to={`/category/${cat.slug}`}
                className="card-glass"
                style={{
                  padding: '2rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(145deg, rgba(27, 32, 46, 0.85) 0%, rgba(20, 24, 34, 0.95) 100%)',
                }}
              >
                {/* Subtle Top Accent Strip */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: `linear-gradient(90deg, ${meta.color}, transparent)`,
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: meta.bg,
                      border: `1px solid ${meta.color}40`,
                      boxShadow: `0 4px 15px ${meta.glow}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: meta.color,
                    }}
                  >
                    <Icon size={26} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: meta.color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      background: `${meta.color}15`,
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    {meta.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginTop: '0.35rem' }}>
                  {title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55, flex: 1 }}>
                  {desc}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: meta.color,
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    marginTop: '0.65rem',
                  }}
                >
                  <span>{t('explore')}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. 360° VIRTUAL PANORAMIC THEATER */}
      <section
        style={{
          background: 'radial-gradient(ellipse at center, rgba(20, 24, 34, 0.95) 0%, rgba(13, 15, 20, 1) 100%)',
          padding: '6rem 0',
          borderTop: '1px solid rgba(245, 158, 11, 0.2)',
          borderBottom: '1px solid rgba(245, 158, 11, 0.2)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: '2.5rem',
              gap: '1.5rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  padding: '0.3rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  marginBottom: '0.75rem',
                }}
              >
                <Radio size={14} color="#ef4444" className="animate-pulse" />
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#f87171',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  Interactive 360° VR Spatial Tour
                </span>
              </div>
              <h2 className="font-display text-gradient-gold" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
                Monumental Landmark Virtual Tours
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '680px' }}>
                Step inside Ethiopia’s most breathtaking monolithic churches, royal castles, and fortified historic towns with interactive 360-degree rotation and spatial exploration.
              </p>
            </div>

            {/* Quick Tour Switcher Tabs */}
            {virtualTours.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {virtualTours.slice(0, 4).map((tour, idx) => {
                  const tourTitle = typeof tour.title === 'object'
                    ? localize(tour.title, tour.siteName || `Site ${idx + 1}`)
                    : String(tour.title || tour.siteName || `Site ${idx + 1}`);
                  return (
                    <button
                      key={tour._id || tour.id || idx}
                      type="button"
                      onClick={() => setActiveTourIndex(idx)}
                      className={`filter-pill ${activeTourIndex === idx ? 'active' : ''}`}
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
                    >
                      <span>{tourTitle}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75), 0 0 35px rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
            }}
          >
            <PanoramaViewer
              sites={virtualTours.length > 0 ? virtualTours : undefined}
              initialSiteId={
                (virtualTours[activeTourIndex] || virtualTours[0])?._id ||
                (virtualTours[activeTourIndex] || virtualTours[0])?.id ||
                (virtualTours[activeTourIndex] || virtualTours[0])?.slug ||
                'lalibela'
              }
            />
          </div>
        </div>
      </section>

      {/* 6. ETHIOPIAN CULTURAL WISDOM & CALLIGRAPHY TRIBUTE */}
      <section className="container">
        <div className="quote-card" style={{ padding: '3.5rem 2.5rem', textAlign: 'center' }}>
          <Quote
            size={44}
            color="var(--gold-primary)"
            style={{ margin: '0 auto 1.5rem', opacity: 0.8 }}
          />

          {/* Amharic Ge'ez Script */}
          <h3
            className="font-display text-gradient-gold"
            style={{
              fontSize: 'clamp(1.4rem, 3.2vw, 2.1rem)',
              fontWeight: 700,
              lineHeight: 1.4,
              marginBottom: '1rem',
            }}
          >
            "ከቀደምት ታሪክ ጥበብን፣ ከባህል ወግ አንድነትን እናወርሳለን።"
          </h3>

          {/* Afaan Oromoo */}
          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: '#d1fae5',
              fontStyle: 'italic',
              marginBottom: '0.85rem',
            }}
          >
            "Seenaa durii irraa ogummaa, aadaa irraa tokkummaa dhalootaaf dabarsina."
          </p>

          {/* English */}
          <p
            style={{
              fontSize: '0.98rem',
              color: 'var(--text-muted)',
              maxWidth: '680px',
              margin: '0 auto',
            }}
          >
            "From ancient stone monuments we inherit wisdom; from living oral traditions we safeguard cultural identity for generations to come."
          </p>
        </div>
      </section>

      {/* 7. INTERACTIVE GEOGRAPHIC MAP TEASER */}
      <section className="container">
        <div
          className="card-glass"
          style={{
            padding: '3.5rem 2.5rem',
            background: 'linear-gradient(135deg, rgba(20, 24, 34, 0.97), rgba(13, 15, 20, 0.98))',
            border: '1px solid var(--border-gold)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '0.85rem' }}>
              <MapPin size={13} />
              <span>Geographic Exploration (FR-11)</span>
            </div>
            <h2 className="font-display text-gradient-gold" style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '1.25rem' }}>
              {t('interactiveMapTeaserTitle')}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
              Explore Ethiopia's spatial geography with high-resolution GPS coordinates, regional administrative zones, elevation profiles, and seasonal visiting recommendations.
            </p>

            {/* Regional Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {['Amhara', 'Oromia', 'Tigray', 'Harari', 'Sidama', 'SNNP', 'Afar', 'Addis Ababa'].map((reg) => (
                <span
                  key={reg}
                  style={{
                    fontSize: '0.78rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    color: '#d1d5db',
                  }}
                >
                  {reg}
                </span>
              ))}
            </div>

            <Link to="/map" className="btn btn-primary" style={{ padding: '0.8rem 1.75rem' }}>
              <Compass size={19} />
              <span>{t('openMap')}</span>
            </Link>
          </div>

          {/* Map Preview Frame with Animated Radar Pins */}
          <div
            style={{
              height: '340px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-gold)',
              position: 'relative',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1000&auto=format&fit=crop&q=80"
              alt="Ethiopia Map Preview"
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.1)' }}
            />

            {/* Simulated Animated GPS Radar Pins */}
            {/* Lalibela Pin */}
            <div style={{ position: 'absolute', top: '38%', left: '48%' }}>
              <div className="radar-ring" />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--gold-primary)', boxShadow: '0 0 10px var(--gold-primary)' }} />
            </div>

            {/* Gondar Pin */}
            <div style={{ position: 'absolute', top: '32%', left: '42%' }}>
              <div className="radar-ring" style={{ animationDelay: '0.6s' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#34d399', boxShadow: '0 0 10px #34d399' }} />
            </div>

            {/* Harar Pin */}
            <div style={{ position: 'absolute', top: '52%', left: '68%' }}>
              <div className="radar-ring" style={{ animationDelay: '1.2s' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#60a5fa', boxShadow: '0 0 10px #60a5fa' }} />
            </div>

            {/* Addis Ababa Pin */}
            <div style={{ position: 'absolute', top: '56%', left: '50%' }}>
              <div className="radar-ring" style={{ animationDelay: '1.8s' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f472b6', boxShadow: '0 0 10px #f472b6' }} />
            </div>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(13, 15, 20, 0.85) 0%, transparent 60%)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: '1.75rem',
              }}
            >
              <Link
                to="/map"
                className="btn btn-secondary btn-sm"
                style={{ backdropFilter: 'blur(10px)', border: '1px solid var(--border-gold)' }}
              >
                <Compass size={16} color="var(--gold-primary)" />
                <span>Launch Interactive Heritage Map</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DISCOVERY TOOLS: ORAL HISTORIES & CULTURAL QUIZZES */}
      <section className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {/* Oral History Box */}
          <div
            className="card-glass"
            style={{
              padding: '2.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              background: 'linear-gradient(145deg, rgba(27, 32, 46, 0.9), rgba(15, 23, 42, 0.95))',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#60a5fa' }}>
                <Mic size={24} />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Oral Storytelling
                </span>
              </div>
              <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>Living Memory</span>
            </div>

            <h3 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>
              {t('oralHistorySpotlight')}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, flex: 1 }}>
              Preserving living memories, elder folklore, and oral traditions with full narrator consent and audio transcripts across English, Afaan Oromoo, and Amharic.
            </p>
            <Link to="/stories" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
              <span>{t('readStory')}</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Cultural Quizzes Box */}
          <div
            className="card-glass"
            style={{
              padding: '2.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              background: 'linear-gradient(145deg, rgba(27, 32, 46, 0.9), rgba(6, 78, 59, 0.35))',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#34d399' }}>
                <Award size={24} />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Cultural Education
                </span>
              </div>
              <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>Interactive Test</span>
            </div>

            <h3 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>
              {t('quizTitle')}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, flex: 1 }}>
              {t('quizSubtitle')}
            </p>
            <Link to="/quizzes" className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>
              <span>{t('startQuiz')}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. EXPERT & INSTITUTION CONTRIBUTOR BANNER */}
      <section className="container" style={{ paddingBottom: '3rem' }}>
        <div
          className="card-glass"
          style={{
            padding: '3rem 2.5rem',
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(20, 24, 34, 0.95) 100%)',
            border: '1px solid var(--border-gold)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
              <ShieldCheck size={14} />
              <span>Cultural Experts & Institutions (FR-01 / BR-01)</span>
            </div>
            <h3 className="font-display text-gradient-gold" style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.65rem' }}>
              Are you a Historian, Researcher, or Museum Curator?
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Join Heritage360 to contribute primary historical sources, document oral histories, and preserve Ethiopia’s cultural heritage through peer-reviewed academic standards.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/register" className="btn btn-primary">
              <ShieldCheck size={18} />
              <span>Join as Contributor</span>
            </Link>
            <Link to="/about" className="btn btn-secondary">
              <span>Learn More</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
