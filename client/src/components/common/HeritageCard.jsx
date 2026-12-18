import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Eye, Volume2, ShieldCheck, ArrowRight, Camera } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useBookmarks } from '../../context/BookmarkContext';
import { resolveBackendUrl } from '../../services/api';

export default function HeritageCard({ record }) {
  const { localize, hasTranslation, t } = useLanguage();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!record) return null;

  const title = localize(record.title, 'Cultural Heritage Item');
  const summary = localize(record.summary, 'Discover the rich history and traditions of Ethiopia.');
  const regionName = localize(record.regionId?.name, record.location?.region || 'Ethiopia');
  const categoryName = localize(record.categoryId?.name, 'Heritage');
  const bookmarked = isBookmarked(record._id || record.id);
  const translationAvailable = hasTranslation(record.title);

  const fallbackImage =
    'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="card-glass" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Thumbnail Header */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden', background: '#0a0d14' }}>
        <img
          src={resolveBackendUrl(record.thumbnailUrl) || fallbackImage}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          loading="lazy"
        />

        {/* Top Floating Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
          <span className="badge badge-gold" style={{ backdropFilter: 'blur(8px)', background: 'rgba(17, 24, 39, 0.75)' }}>
            {categoryName}
          </span>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(record);
            }}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark this heritage'}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(17, 24, 39, 0.75)',
              backdropFilter: 'blur(8px)',
              border: bookmarked ? '1px solid var(--gold-primary)' : '1px solid rgba(255, 255, 255, 0.15)',
              color: bookmarked ? 'var(--gold-primary)' : '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <Bookmark size={16} fill={bookmarked ? 'var(--gold-primary)' : 'none'} />
          </button>
        </div>

        {/* Feature Tags on Image Bottom */}
        <div style={{ position: 'absolute', bottom: '10px', left: '12px', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', zIndex: 2 }}>
          {record.galleryPhotos && record.galleryPhotos.length > 0 && (
            <span className="badge badge-gold" style={{ background: 'rgba(20, 24, 34, 0.85)', backdropFilter: 'blur(4px)' }}>
              <Camera size={11} /> {record.galleryPhotos.length + (record.thumbnailUrl ? 1 : 0)} Photos
            </span>
          )}
          {record.panoramaUrl && (
            <span className="badge badge-green" style={{ background: 'rgba(6, 78, 59, 0.85)', backdropFilter: 'blur(4px)' }}>
              <Eye size={12} /> 360° Tour
            </span>
          )}
          {record.audioUrl && (
            <span className="badge badge-gold" style={{ background: 'rgba(180, 83, 9, 0.85)', backdropFilter: 'blur(4px)' }}>
              <Volume2 size={12} /> Audio
            </span>
          )}
        </div>

        {/* Gradient shadow overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13, 15, 20, 0.85) 0%, transparent 50%)' }} />
      </div>

      {/* Card Body */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Region & Verification indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <MapPin size={13} color="var(--gold-primary)" />
            <span>{regionName}</span>
          </div>
          {record.verificationStatus === 'verified' && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#34d399', fontWeight: 600 }}>
              <ShieldCheck size={13} /> Verified
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: '1.15rem',
            fontWeight: 700,
            marginBottom: '0.65rem',
            color: '#fff',
            lineHeight: 1.35,
          }}
        >
          <Link to={`/heritage/${record.slug || record._id}`} style={{ transition: 'color 0.2s' }}>
            {title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p
          style={{
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
            lineHeight: 1.55,
            marginBottom: '1rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            flex: 1,
          }}
        >
          {summary}
        </p>

        {/* Missing translation indicator if applicable */}
        {!translationAvailable && (
          <div style={{ fontSize: '0.72rem', color: 'var(--gold-primary)', background: 'rgba(245, 158, 11, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', marginBottom: '0.85rem' }}>
            {t('translationMissingNotice')}
          </div>
        )}

        {/* Card Footer Link */}
        <Link
          to={`/heritage/${record.slug || record._id}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: 'var(--gold-primary)',
          }}
        >
          <span>{t('viewDetails')}</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

