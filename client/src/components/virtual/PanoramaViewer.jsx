import React, { useState, useRef, useEffect } from 'react';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Compass,
  Info,
} from 'lucide-react';
import { resolveBackendUrl } from '../../services/api';

export const PANORAMA_SITES = [
  {
    id: 'lalibela',
    title: 'Rock-Hewn Church of St. George (Bete Giyorgis), Lalibela',
    region: 'Amhara',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=2000&auto=format&fit=crop&q=80',
    description: '12th-century monolithic rock-hewn cruciform church carved 12 meters straight down into volcanic tuff.',
    hotspots: [
      { x: 30, y: 55, title: 'Cruciform Roof', text: 'Three Greek crosses carved into the stone roof to channel rainwater.' },
      { x: 65, y: 70, title: 'Entrance Trench', text: 'Deep subterranean trench connecting the 11 rock churches of Lalibela.' },
    ],
  },
  {
    id: 'gondar',
    title: 'Fasil Ghebbi Imperial Castle & Towers, Gondar',
    region: 'Amhara',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=2000&auto=format&fit=crop&q=80',
    description: '17th-century castle of Emperor Fasilides, known as the Camelot of Africa.',
    hotspots: [
      { x: 45, y: 40, title: 'Main Watchtower', text: 'Strategic 32-meter stone watchtower overlooking the imperial court.' },
    ],
  },
  {
    id: 'harar',
    title: 'Harar Jugol Ancient Walled City & Gates',
    region: 'Harari',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=2000&auto=format&fit=crop&q=80',
    description: 'Fourth holiest city of Islam with 82 historic mosques and five stone gates.',
    hotspots: [
      { x: 50, y: 60, title: 'Shoa Gate (Asmadin Bari)', text: 'Historical western portal of the historic fortified wall.' },
    ],
  },
  {
    id: 'axum',
    title: 'Northern Stelae Park of Ancient Aksum',
    region: 'Tigray',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=2000&auto=format&fit=crop&q=80',
    description: 'Colossal 24-meter single-granite obelisk erected in the 4th century by King Ezana.',
    hotspots: [
      { x: 52, y: 48, title: 'Great Stele Carvings', text: 'False doors and multi-story false windows carved in pure granite.' },
    ],
  },
];

export default function PanoramaViewer({ sites = PANORAMA_SITES, initialSiteId = 'lalibela', onSiteChange }) {
  const activeSites = sites && sites.length > 0 ? sites : PANORAMA_SITES;

  const [selectedSite, setSelectedSite] = useState(() => {
    return (
      activeSites.find((s) => s.id === initialSiteId || s._id === initialSiteId || s.slug === initialSiteId) ||
      activeSites[0]
    );
  });

  const [panX, setPanX] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isRotating, setIsRotating] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);

  // Sync when initialSiteId or sites changes
  useEffect(() => {
    const matched = activeSites.find(
      (s) => s.id === initialSiteId || s._id === initialSiteId || s.slug === initialSiteId
    );
    const currentId = selectedSite?._id || selectedSite?.id || selectedSite?.slug;
    const matchedId = matched?._id || matched?.id || matched?.slug;

    if (matched && matchedId !== currentId) {
      setSelectedSite(matched);
      setPanX(0);
      setActiveHotspot(null);
    } else if (!selectedSite && activeSites.length > 0) {
      setSelectedSite(activeSites[0]);
    }
  }, [initialSiteId, sites]);

  // Auto rotation
  useEffect(() => {
    let animId;
    if (isRotating && !isDragging.current) {
      const step = () => {
        setPanX((prev) => (prev + 0.15) % 100);
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isRotating]);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    setIsRotating(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const delta = e.clientX - startX.current;
    startX.current = e.clientX;
    setPanX((prev) => (prev - delta * 0.15 + 100) % 100);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      isDragging.current = true;
      startX.current = e.touches[0].clientX;
      setIsRotating(false);
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current || e.touches.length !== 1) return;
    const delta = e.touches[0].clientX - startX.current;
    startX.current = e.touches[0].clientX;
    setPanX((prev) => (prev - delta * 0.2 + 100) % 100);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const getSiteTitle = (site) => {
    if (!site) return 'Ethiopian Heritage 360° VR';
    if (typeof site.title === 'object') {
      return site.title.en || site.title.am || site.title.om || 'Virtual Tour';
    }
    return site.title || 'Virtual Tour';
  };

  const getSiteImage = (site) => {
    if (!site) return 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=2000&auto=format&fit=crop&q=80';
    return resolveBackendUrl(site.imageUrl || site.image || site.thumbnailUrl);
  };

  const getSiteRegion = (site) => {
    if (!site || !site.region) return 'Ethiopia';
    if (typeof site.region === 'object') {
      return site.region.en || site.region.name?.en || 'Ethiopia';
    }
    return String(site.region);
  };

  const currentTitle = getSiteTitle(selectedSite);
  const currentImage = getSiteImage(selectedSite);
  const currentRegion = getSiteRegion(selectedSite);
  const currentHotspots = selectedSite?.hotspots || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Site Selector Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
        {activeSites.map((site) => {
          const siteId = site._id || site.id || site.slug;
          const isSelected = (selectedSite?._id || selectedSite?.id || selectedSite?.slug) === siteId;
          const shortTitle = getSiteTitle(site).split(',')[0];

          return (
            <button
              key={siteId}
              onClick={() => {
                setSelectedSite(site);
                setPanX(0);
                setActiveHotspot(null);
                if (onSiteChange) onSiteChange(site);
              }}
              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Compass size={14} />
              <span>{shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Main 360 Viewport Container */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: '100%',
          height: isFullscreen ? '100vh' : 'clamp(300px, 60vw, 520px)',
          borderRadius: isFullscreen ? '0' : 'var(--radius-lg)',
          overflow: 'hidden',
          cursor: isDragging.current ? 'grabbing' : 'grab',
          border: '1px solid var(--border-gold)',
          boxShadow: 'var(--shadow-card)',
          userSelect: 'none',
          touchAction: 'pan-y',
          background: '#090b10',
        }}
      >
        {/* Equirectangular Panorama Layer with transform */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${currentImage})`,
            backgroundRepeat: 'repeat-x',
            backgroundPosition: `${panX}% 50%`,
            backgroundSize: `${220 * zoom}% auto`,
            filter: 'contrast(1.05) saturate(1.1)',
            transition: isDragging.current ? 'none' : 'background-size 0.2s ease',
          }}
        />

        {/* 360 Overlay Grid & Horizon Guideline */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(13, 15, 20, 0.4) 100%)',
          }}
        />

        {/* Interactive Hotspots */}
        {currentHotspots.map((h, i) => {
          const currentX = (h.x + (100 - panX)) % 100;
          return (
            <div
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setActiveHotspot(activeHotspot === i ? null : i);
              }}
              style={{
                position: 'absolute',
                left: `${currentX}%`,
                top: `${h.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 14px var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#111827',
                  animation: 'pulse 2s infinite',
                }}
              >
                <Info size={17} />
              </div>

              {activeHotspot === i && (
                <div
                  className="card-glass"
                  style={{
                    position: 'absolute',
                    bottom: '38px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'min(260px, 76vw)',
                    padding: '0.9rem',
                    zIndex: 20,
                    background: 'rgba(20, 24, 34, 0.96)',
                    border: '1px solid var(--border-gold)',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                  }}
                >
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '0.3rem' }}>
                    {h.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#e5e7eb', lineHeight: 1.45 }}>
                    {h.text}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Top Info Banner */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 15,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.85)',
              backdropFilter: 'blur(8px)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
              {currentTitle}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Region: {currentRegion} • Drag to look 360° • Zoom: {Math.round(zoom * 100)}%
            </div>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            background: 'rgba(17, 24, 39, 0.85)',
            backdropFilter: 'blur(10px)',
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-gold)',
            zIndex: 15,
          }}
        >
          <button
            onClick={() => setIsRotating(!isRotating)}
            title={isRotating ? 'Pause rotation' : 'Start auto-rotation'}
            style={{ color: isRotating ? 'var(--gold-primary)' : '#fff', padding: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            {isRotating ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button
            onClick={() => setZoom((z) => Math.min(z + 0.25, 2.5))}
            title="Zoom In"
            style={{ color: '#fff', padding: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <ZoomIn size={18} />
          </button>

          <button
            onClick={() => setZoom((z) => Math.max(z - 0.25, 0.75))}
            title="Zoom Out"
            style={{ color: '#fff', padding: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <ZoomOut size={18} />
          </button>

          <button
            onClick={() => {
              setZoom(1);
              setPanX(0);
            }}
            title="Reset View"
            style={{ color: '#fff', padding: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <RotateCcw size={18} />
          </button>

          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            style={{ color: '#fff', padding: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
