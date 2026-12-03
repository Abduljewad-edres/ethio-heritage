import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Bookmark,
  Share2,
  AlertTriangle,
  Eye,
  Volume2,
  Clock,
  Compass,
  Calendar,
  DollarSign,
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  BookOpen,
  Languages,
  Check,
  ChevronLeft,
  ChevronRight,
  Camera,
  Maximize2,
  X,
  ExternalLink,
  Layers,
  Sparkles,
  Mountain,
  Award,
} from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarkContext';
import ReportModal from '../components/common/ReportModal';
import PanoramaViewer from '../components/virtual/PanoramaViewer';

export default function HeritageDetailPage() {
  const { slugOrId } = useParams();
  const { language, localize, t } = useLanguage();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeLangTab, setActiveLangTab] = useState(language);
  const [showPanoramaModal, setShowPanoramaModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Gallery viewer state
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveLangTab(language);
  }, [language]);

  useEffect(() => {
    const fetchRecord = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/heritage/${slugOrId}`);
        if (res.data?.record) {
          setRecord(res.data.record);
          setActivePhotoIndex(0);
        } else {
          setError('Heritage record not found.');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Error loading heritage record details.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecord();
  }, [slugOrId]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
        {t('loading')}
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '6rem 0' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#f87171' }}>
          {error || 'Heritage record not found'}
        </h2>
        <Link to="/explore" className="btn btn-primary btn-sm">
          {t('backToExplore')}
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(record._id || record.id);
  const title = record.title?.[activeLangTab] || record.title?.en || 'Heritage Site';
  const summary = record.summary?.[activeLangTab] || record.summary?.en || '';
  const description = record.descriptions?.[activeLangTab] || record.descriptions?.en || '';
  const history = record.historicalBackground?.[activeLangTab] || record.historicalBackground?.en || '';
  const architectural = record.architecturalDetails?.[activeLangTab] || record.architecturalDetails?.en || '';
  const significance = record.culturalSignificance?.[activeLangTab] || record.culturalSignificance?.en || '';
  const regionName = localize(record.regionId?.name, record.location?.region || 'Ethiopia');
  const categoryName = localize(record.categoryId?.name, 'Heritage Category');

  // Build consolidated photo collection (Primary thumbnail + all gallery photos)
  const photos = [];
  if (record.thumbnailUrl) {
    photos.push({
      url: record.thumbnailUrl,
      caption: record.title?.[activeLangTab] || record.title?.en || 'Principal Archival Overview',
      photographer: record.institutionId?.institutionName || 'Authority for Research and Conservation of Cultural Heritage',
    });
  }
  if (record.galleryPhotos && Array.isArray(record.galleryPhotos)) {
    record.galleryPhotos.forEach((item) => {
      if (item.url && !photos.some((p) => p.url === item.url)) {
        photos.push(item);
      }
    });
  }
  // Fallback if somehow empty
  if (photos.length === 0) {
    photos.push({
      url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1600&auto=format&fit=crop&q=80',
      caption: 'Ethiopian Cultural Heritage Site Overview',
      photographer: 'Heritage360 Digital Archive',
    });
  }

  const activePhoto = photos[activePhotoIndex] || photos[0];

  const handlePrevPhoto = (e) => {
    if (e) e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNextPhoto = (e) => {
    if (e) e.stopPropagation();
    setActivePhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Google Maps search query
  const mapsUrl = record.location?.latitude && record.location?.longitude
    ? `https://www.google.com/maps/search/?api=1&query=${record.location.latitude},${record.location.longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${title}, ${regionName}, Ethiopia`)}`;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>
      {/* Top Breadcrumb Navigation & Trilingual Language Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <Link
          to="/explore"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-muted)',
            fontSize: '0.88rem',
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} />
          {t('backToExplore')}
        </Link>

        {/* Trilingual Record Content Language Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-card)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-gold)' }}>
          <Languages size={15} color="var(--gold-primary)" />
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>View Text In:</span>
          {[
            { code: 'en', label: 'English' },
            { code: 'om', label: 'Afaan Oromoo' },
            { code: 'am', label: 'አማርኛ' },
          ].map((lang) => {
            const hasText = Boolean(record.title?.[lang.code] && record.title[lang.code].trim() !== '');
            return (
              <button
                key={lang.code}
                onClick={() => setActiveLangTab(lang.code)}
                style={{
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: activeLangTab === lang.code ? '#111827' : hasText ? 'var(--text-main)' : 'var(--text-sub)',
                  background: activeLangTab === lang.code ? 'var(--gold-primary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {lang.label}
                {!hasText && <span style={{ fontSize: '0.65rem', color: 'var(--gold-dark)' }}>*</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Visual Header Banner */}
      <div
        style={{
          position: 'relative',
          height: '420px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <img
          src={record.thumbnailUrl || photos[0]?.url}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13, 15, 20, 0.95) 0%, rgba(13, 15, 20, 0.3) 60%, transparent 100%)' }} />

        {/* Action Buttons Floating on Image Top */}
        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '0.65rem', zIndex: 10 }}>
          <button
            onClick={() => toggleBookmark(record)}
            className="btn btn-secondary btn-sm"
            style={{ backdropFilter: 'blur(8px)', background: 'rgba(20, 24, 34, 0.85)' }}
          >
            <Bookmark size={16} fill={bookmarked ? 'var(--gold-primary)' : 'none'} color={bookmarked ? 'var(--gold-primary)' : '#fff'} />
            <span>{bookmarked ? t('saved') : t('saveToFavorites')}</span>
          </button>

          <button
            onClick={handleShare}
            className="btn btn-secondary btn-sm"
            style={{ backdropFilter: 'blur(8px)', background: 'rgba(20, 24, 34, 0.85)' }}
          >
            {copied ? <Check size={16} color="#34d399" /> : <Share2 size={16} />}
            <span>{copied ? 'Copied Link' : 'Share'}</span>
          </button>

          <button
            onClick={() => setShowReportModal(true)}
            className="btn btn-secondary btn-sm"
            title={t('reportInaccuracy')}
            style={{ backdropFilter: 'blur(8px)', background: 'rgba(20, 24, 34, 0.85)' }}
          >
            <AlertTriangle size={16} color="#f87171" />
          </button>
        </div>

        {/* Floating Title & Metadata on Image Bottom */}
        <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', zIndex: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-gold">{categoryName}</span>
            <span className="badge badge-green">
              <MapPin size={12} /> {regionName}
            </span>
            {record.verificationStatus === 'verified' && (
              <span className="badge badge-green">
                <ShieldCheck size={12} /> Verified Cultural Heritage
              </span>
            )}
            {photos.length > 1 && (
              <span className="badge badge-gold" style={{ background: 'rgba(245, 158, 11, 0.2)' }}>
                <Camera size={12} /> {photos.length} Photos in Archival Gallery
              </span>
            )}
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>
            {title}
          </h1>
        </div>
      </div>

      {/* Main Content Layout (2 Columns) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(320px, 1fr)', gap: '2.5rem' }}>
        {/* Left Column: Descriptions, Multi-Photo Gallery, 360 Tour, Architecture, History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* Summary Callout */}
          {summary && (
            <div
              style={{
                fontSize: '1.15rem',
                lineHeight: 1.7,
                color: '#e5e7eb',
                padding: '1.5rem',
                background: 'rgba(245, 158, 11, 0.05)',
                borderLeft: '4px solid var(--gold-primary)',
                borderRadius: '0 var(--radius-md) var(--radius-md) 0',
              }}
            >
              {summary}
            </div>
          )}

          {/* DEDICATED MULTI-PHOTO GALLERY & ARCHIVAL CAROUSEL (User Requested) */}
          <div
            className="card-glass"
            style={{
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)',
              background: 'linear-gradient(180deg, rgba(20, 24, 34, 0.9) 0%, rgba(13, 15, 20, 0.95) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Camera size={22} color="var(--gold-primary)" />
                  Visual Archival Gallery & Photographic Exploration
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Examine detailed architectural perspectives, sacred relics, and cultural moments ({photos.length} archival photos)
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
                  Photo {activePhotoIndex + 1} of {photos.length}
                </span>
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
                  title="Expand to Fullscreen Lightbox"
                >
                  <Maximize2 size={13} /> Fullscreen
                </button>
              </div>
            </div>

            {/* Main Interactive Active Photo Display */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '440px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                background: '#090b10',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <img
                src={activePhoto.url}
                alt={activePhoto.caption || title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease',
                  cursor: 'zoom-in',
                }}
                onClick={() => setIsLightboxOpen(true)}
              />

              {/* Gradient Scrim for text readability */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: 'linear-gradient(to top, rgba(13, 15, 20, 0.95) 0%, rgba(13, 15, 20, 0.2) 40%, transparent 100%)',
                }}
              />

              {/* Navigation Left / Right Buttons Overlaid */}
              {photos.length > 1 && (
                <>
                  <button
                    onClick={handlePrevPhoto}
                    aria-label="Previous photo"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '12px',
                      transform: 'translateY(-50%)',
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: 'rgba(13, 15, 20, 0.75)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--gold-primary)', e.currentTarget.style.color = '#111')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(13, 15, 20, 0.75)', e.currentTarget.style.color = '#fff')}
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    onClick={handleNextPhoto}
                    aria-label="Next photo"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      right: '12px',
                      transform: 'translateY(-50%)',
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: 'rgba(13, 15, 20, 0.75)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--gold-primary)', e.currentTarget.style.color = '#111')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(13, 15, 20, 0.75)', e.currentTarget.style.color = '#fff')}
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              {/* Caption & Attribution Overlay Banner */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', lineHeight: 1.4, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                  {activePhoto.caption || title}
                </div>
                {activePhoto.photographer && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--gold-light)' }}>
                    <Camera size={12} />
                    <span>Archive / Contributor: {activePhoto.photographer}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Strip for 1-Click Photo Switching */}
            {photos.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  gap: '0.75rem',
                  marginTop: '1rem',
                  overflowX: 'auto',
                  paddingBottom: '0.5rem',
                  scrollbarWidth: 'thin',
                }}
              >
                {photos.map((photo, idx) => {
                  const isActive = idx === activePhotoIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIndex(idx)}
                      style={{
                        position: 'relative',
                        width: '100px',
                        height: '66px',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: isActive ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                        opacity: isActive ? 1 : 0.65,
                        transform: isActive ? 'scale(1.03)' : 'scale(1)',
                        transition: 'all 0.2s ease',
                        cursor: 'pointer',
                        padding: 0,
                        background: '#000',
                      }}
                      title={photo.caption || `Photo ${idx + 1}`}
                    >
                      <img
                        src={photo.url}
                        alt={`Thumbnail ${idx + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {isActive && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '3px',
                            right: '3px',
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: 'var(--gold-primary)',
                            boxShadow: '0 0 6px var(--gold-primary)',
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 360° Virtual Experience Button if available */}
          {record.panoramaUrl && (
            <div
              className="card-glass"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                border: '1px solid #34d399',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(52, 211, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399' }}>
                  <Eye size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>
                    360° Panoramic Virtual Tour Available
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Explore the architectural details and sacred grounds from every angle.
                  </p>
                </div>
              </div>
              <button onClick={() => setShowPanoramaModal(!showPanoramaModal)} className="btn btn-primary btn-sm">
                <Eye size={16} /> {showPanoramaModal ? 'Hide 360 Tour' : 'Launch 360 Experience'}
              </button>
            </div>
          )}

          {/* Embedded 360 Panorama Viewer */}
          {showPanoramaModal && (
            <div style={{ margin: '0.5rem 0' }}>
              <PanoramaViewer initialSiteId="lalibela" />
            </div>
          )}

          {/* Audio Player if recording exists (Music or Oral History) */}
          {record.audioUrl && (
            <div className="card-glass" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                <Volume2 size={18} />
                <span>Audio Recording & Liturgical Chant</span>
              </div>
              <audio controls style={{ width: '100%', borderRadius: 'var(--radius-sm)' }}>
                <source src={record.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}

          {/* Architectural & Structural Design (User Requested Additional Info) */}
          {architectural && (
            <div
              className="card-glass"
              style={{
                padding: '1.75rem',
                borderLeft: '4px solid #60a5fa',
                background: 'linear-gradient(180deg, rgba(30, 58, 138, 0.08) 0%, transparent 100%)',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#93c5fd', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Layers size={20} />
                Architectural & Structural Highlights
              </h3>
              <div style={{ fontSize: '0.95rem', color: '#e2e8f0', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {architectural}
              </div>
            </div>
          )}

          {/* Cultural Significance & Intangible Values (User Requested Additional Info) */}
          {significance && (
            <div
              className="card-glass"
              style={{
                padding: '1.75rem',
                borderLeft: '4px solid var(--gold-primary)',
                background: 'linear-gradient(180deg, rgba(245, 158, 11, 0.08) 0%, transparent 100%)',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gold-light)', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Award size={20} />
                Cultural Significance & Living Heritage Values
              </h3>
              <div style={{ fontSize: '0.95rem', color: '#f3f4f6', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {significance}
              </div>
            </div>
          )}

          {/* Detailed Descriptions */}
          {description && (
            <div>
              <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
                Cultural Description & Living Heritage
              </h2>
              <div style={{ fontSize: '1rem', color: '#d1d5db', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {description}
              </div>
            </div>
          )}

          {/* Historical Background */}
          {history && (
            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
              <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
                Historical Background & Origin
              </h2>
              <div style={{ fontSize: '1rem', color: '#d1d5db', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {history}
              </div>
            </div>
          )}

          {/* References & Sources (BR-06) */}
          {record.references && record.references.length > 0 && (
            <div className="card-glass" style={{ padding: '1.5rem', marginTop: '0.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <BookOpen size={18} />
                {t('referencesAndSources')}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
                {record.references.map((ref, i) => (
                  <li key={i} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', borderLeft: '3px solid var(--gold-dark)', paddingLeft: '0.85rem' }}>
                    <div style={{ fontWeight: 600, color: '#fff' }}>{ref.title}</div>
                    <div>
                      {ref.author && `By ${ref.author}`} {ref.year && `(${ref.year})`}
                    </div>
                    {ref.url && (
                      <a href={ref.url} target="_blank" rel="noreferrer" style={{ color: 'var(--gold-primary)', textDecoration: 'underline', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                        <span>Source Link</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Sidebar: Granular Location, Key Facts, Visiting Guidance, Conservation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Granular Geographic Location Card (User Requested additional location info) */}
          <div className="card-glass" style={{ padding: '1.5rem', borderTop: '3px solid var(--gold-primary)' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={18} color="var(--gold-primary)" />
              {t('locationAndRegion')}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '0.88rem' }}>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Regional State</div>
                <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>{regionName}</div>
              </div>

              {record.location?.zone && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Zone / Province</div>
                  <div style={{ fontWeight: 600, color: '#fff' }}>{record.location.zone}</div>
                </div>
              )}

              {record.location?.woreda && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Woreda / District</div>
                  <div style={{ fontWeight: 600, color: '#fff' }}>{record.location.woreda}</div>
                </div>
              )}

              {record.location?.city && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>City / Town</div>
                  <div style={{ fontWeight: 600, color: '#fff' }}>{record.location.city}</div>
                </div>
              )}

              {record.location?.specificLocality && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Specific Locality / Ridge</div>
                  <div style={{ fontWeight: 600, color: '#34d399' }}>{record.location.specificLocality}</div>
                </div>
              )}

              {record.location?.elevation && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Mountain size={12} /> Elevation
                  </div>
                  <div style={{ fontWeight: 600, color: '#fff' }}>{record.location.elevation}</div>
                </div>
              )}

              {record.location?.latitude && (
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>GPS Coordinates</div>
                  <div style={{ fontFamily: 'monospace', color: 'var(--gold-primary)', fontWeight: 600 }}>
                    {record.location.latitude.toFixed(4)}° N, {record.location.longitude.toFixed(4)}° E
                  </div>
                </div>
              )}

              {/* Open in Maps Button */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '0.5rem', justifyContent: 'center' }}
              >
                <Compass size={15} />
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>

              {/* Associated Communities */}
              {record.associatedCommunities && record.associatedCommunities.length > 0 && (
                <div style={{ marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                    {t('associatedCommunities')}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {record.associatedCommunities.map((c, i) => (
                      <span key={i} className="badge badge-gold" style={{ fontSize: '0.72rem' }}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Visiting & Tourism Information (FR-03) */}
          {record.visitingInfo && (record.visitingInfo.bestTime || record.visitingInfo.openHours || record.visitingInfo.tips) && (
            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={18} />
                {t('visitingInformation')}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem' }}>
                {record.visitingInfo.bestTime && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      <Calendar size={13} /> {t('bestTimeToVisit')}
                    </div>
                    <div style={{ color: '#fff', fontWeight: 500 }}>{record.visitingInfo.bestTime}</div>
                  </div>
                )}

                {record.visitingInfo.openHours && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      <Clock size={13} /> {t('openingHours')}
                    </div>
                    <div style={{ color: '#fff' }}>{record.visitingInfo.openHours}</div>
                  </div>
                )}

                {record.visitingInfo.entranceFee && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      <DollarSign size={13} /> {t('entranceFee')}
                    </div>
                    <div style={{ color: '#fff' }}>{record.visitingInfo.entranceFee}</div>
                  </div>
                )}

                {record.visitingInfo.tips && (
                  <div style={{ padding: '0.75rem', background: 'rgba(245, 158, 11, 0.08)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--gold-primary)' }}>
                    <div style={{ color: 'var(--gold-primary)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      {t('travelTips')}
                    </div>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.82rem', lineHeight: 1.5 }}>{record.visitingInfo.tips}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Conservation Status Card */}
          {record.conservationStatus && record.conservationStatus.status && (
            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldAlert size={18} color="var(--gold-primary)" />
                {t('conservationStatus')}
              </h3>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Condition</span>
                <span className="badge badge-green">{record.conservationStatus.status}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Threat Level</span>
                <span className="badge badge-gold">{record.conservationStatus.threatLevel || 'Low'}</span>
              </div>

              {record.conservationStatus.conservationNotes && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '0.5rem' }}>
                  {record.conservationStatus.conservationNotes}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.94)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 4000,
            padding: '1.5rem',
          }}
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Top Bar with counter & close */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '24px',
              right: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 4010,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600 }}>
              <span style={{ color: 'var(--gold-primary)' }}>{title}</span> — Photo {activePhotoIndex + 1} of {photos.length}
            </div>

            <button
              onClick={() => setIsLightboxOpen(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>
          </div>

          {/* Central Image Viewer */}
          <div
            style={{
              position: 'relative',
              maxWidth: '92vw',
              maxHeight: '78vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.url}
              alt={activePhoto.caption || title}
              style={{
                maxWidth: '92vw',
                maxHeight: '76vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
              }}
            />

            {/* Lightbox Prev / Next Buttons */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={handlePrevPhoto}
                  style={{
                    position: 'absolute',
                    left: '-60px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(6px)',
                    border: 'none',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <ChevronLeft size={28} />
                </button>

                <button
                  onClick={handleNextPhoto}
                  style={{
                    position: 'absolute',
                    right: '-60px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(6px)',
                    border: 'none',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption in Lightbox */}
          <div
            style={{
              marginTop: '1.25rem',
              maxWidth: '800px',
              textAlign: 'center',
              zIndex: 4010,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              {activePhoto.caption || title}
            </div>
            {activePhoto.photographer && (
              <div style={{ color: 'var(--gold-light)', fontSize: '0.85rem' }}>
                Archive / Photographer: {activePhoto.photographer}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        heritageRecordId={record._id || record.id}
        recordTitle={title}
      />
    </div>
  );
}
