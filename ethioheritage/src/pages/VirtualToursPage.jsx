import React, { useState, useEffect, useRef } from 'react';
import { Eye, Compass, Info, Sparkles, MapPin, Layers, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import PanoramaViewer, { PANORAMA_SITES } from '../components/virtual/PanoramaViewer';

export default function VirtualToursPage() {
  const { t, localize } = useLanguage();
  const [tours, setTours] = useState(PANORAMA_SITES);
  const [loading, setLoading] = useState(true);
  const [selectedTourId, setSelectedTourId] = useState('lalibela');
  const viewerRef = useRef(null);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const res = await api.get('/virtual-tours');
        if (res.data?.virtualTours && res.data.virtualTours.length > 0) {
          setTours(res.data.virtualTours);
          const first = res.data.virtualTours[0];
          setSelectedTourId(first._id || first.id || first.slug || 'lalibela');
        }
      } catch (err) {
        console.warn('Using default virtual tours fallback:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  const handleSelectTour = (tour) => {
    const id = tour._id || tour.id || tour.slug;
    setSelectedTourId(id);
    if (viewerRef.current) {
      viewerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getTourTitle = (tour) => {
    if (!tour) return '360° Virtual Tour';
    if (typeof tour.title === 'object') {
      return tour.title.en || tour.title.am || tour.title.om || 'Virtual Tour';
    }
    return tour.title;
  };

  const getTourDescription = (tour) => {
    if (!tour) return '';
    if (typeof tour.description === 'object') {
      return tour.description.en || tour.description.am || tour.description.om || '';
    }
    return tour.description;
  };

  const getTourImage = (tour) => {
    return tour.thumbnailUrl || tour.imageUrl || tour.image;
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Top Header Banner */}
      <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
        <div className="badge badge-green" style={{ marginBottom: '0.65rem' }}>
          <Sparkles size={13} /> Virtual Reality & Digital Preservation (FR-12)
        </div>
        <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#fff', marginBottom: '0.75rem', lineHeight: 1.2 }}>
          {t('virtualTours')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Experience Ethiopia’s most monumental architectural sanctuaries, rock churches, castles, and historic gates in high-definition 360-degree panoramic virtual reality. Drag to explore every angle, zoom into monolithic stone relief, and inspect historical hotspots.
        </p>
      </div>

      {/* 360 Panorama Viewer */}
      <div ref={viewerRef} style={{ scrollMarginTop: '100px', marginBottom: '4.5rem' }}>
        <PanoramaViewer
          sites={tours}
          initialSiteId={selectedTourId}
          onSiteChange={(site) => setSelectedTourId(site._id || site.id || site.slug)}
        />
      </div>

      {/* Available 360° Heritage Sanctuaries Directory */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '0.25rem' }}>
              Available 360° Heritage Sanctuaries ({tours.length})
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Select any sanctuary below to launch and explore its interactive 360° sphere.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
          {tours.map((site) => {
            const siteId = site._id || site.id || site.slug;
            const isCurrentlyActive = (selectedTourId === siteId);
            const title = getTourTitle(site);
            const description = getTourDescription(site);
            const image = getTourImage(site);
            const hotspotsCount = site.hotspots?.length || 0;

            return (
              <div
                key={siteId}
                className="card-glass"
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  border: isCurrentlyActive ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  boxShadow: isCurrentlyActive ? '0 0 20px rgba(245, 158, 11, 0.25)' : 'var(--shadow-card)',
                  transition: 'transform 0.25s ease, border-color 0.25s ease',
                }}
              >
                {/* Thumbnail Header with 360 Badge */}
                <div style={{ position: 'relative', height: '180px', overflow: 'hidden', background: '#0a0d14' }}>
                  <img
                    src={image}
                    alt={title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />

                  {/* Gradient overlay */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13, 15, 20, 0.9) 0%, transparent 60%)' }} />

                  {/* 360 VR Badge */}
                  <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 2 }}>
                    <span className="badge badge-green" style={{ backdropFilter: 'blur(6px)', background: 'rgba(6, 78, 59, 0.9)' }}>
                      <Eye size={12} /> 360° VR
                    </span>
                  </div>

                  {/* Region badge */}
                  <div style={{ position: 'absolute', bottom: '10px', left: '12px', zIndex: 2 }}>
                    <span className="badge badge-gold" style={{ fontSize: '0.75rem', backdropFilter: 'blur(6px)', background: 'rgba(20, 24, 34, 0.85)' }}>
                      <MapPin size={11} /> {site.region || 'Ethiopia'}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem', lineHeight: 1.35 }}>
                    {title}
                  </h4>
                  <p
                    style={{
                      fontSize: '0.84rem',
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
                    {description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
                      {hotspotsCount > 0 ? `${hotspotsCount} Hotspots` : 'Full 360° Panorama'}
                    </span>

                    <button
                      onClick={() => handleSelectTour(site)}
                      className={`btn btn-sm ${isCurrentlyActive ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ fontSize: '0.82rem' }}
                    >
                      <Eye size={14} />
                      <span>{isCurrentlyActive ? 'Currently Viewing' : 'Launch 360° Experience'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
