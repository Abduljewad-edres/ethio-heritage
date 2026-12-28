import React, { useState, useEffect } from 'react';
import {
  PlusCircle,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  MapPin,
  Image as ImageIcon,
  Trash2,
  Sparkles,
  Layers,
  Compass,
  Info,
  ExternalLink,
} from 'lucide-react';
import api, { resolveBackendUrl } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function HistorianDashboard() {
  const { user } = useAuth();
  const { localize } = useLanguage();

  const [activeTab, setActiveTab] = useState('submissions'); // 'submissions' | 'new_record'
  const [contributions, setContributions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Trilingual Titles
  const [titleEn, setTitleEn] = useState('');
  const [titleOm, setTitleOm] = useState('');
  const [titleAm, setTitleAm] = useState('');

  // Classification
  const [categoryId, setCategoryId] = useState('');
  const [regionId, setRegionId] = useState('');
  const [recordType, setRecordType] = useState('historical_site');

  // Trilingual Summaries & Descriptions
  const [summaryEn, setSummaryEn] = useState('');
  const [summaryOm, setSummaryOm] = useState('');
  const [summaryAm, setSummaryAm] = useState('');
  const [descEn, setDescEn] = useState('');
  const [historyEn, setHistoryEn] = useState('');

  // Additional Detailed Descriptions (Architectural & Cultural)
  const [architecturalEn, setArchitecturalEn] = useState('');
  const [culturalSignificanceEn, setCulturalSignificanceEn] = useState('');

  // Granular Geographic Location
  const [zone, setZone] = useState('');
  const [woreda, setWoreda] = useState('');
  const [city, setCity] = useState('');
  const [specificLocality, setSpecificLocality] = useState('');
  const [elevation, setElevation] = useState('');
  const [latitude, setLatitude] = useState(9.03);
  const [longitude, setLongitude] = useState(38.74);

  // Primary Media
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [panoramaUrl, setPanoramaUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');

  // Dynamic Multiple Additional Photos Gallery
  const [galleryPhotos, setGalleryPhotos] = useState([
    {
      url: '',
      caption: '',
      photographer: '',
    },
  ]);

  // Visiting & Travel Guidance
  const [bestTime, setBestTime] = useState('');
  const [openHours, setOpenHours] = useState('');
  const [entranceFee, setEntranceFee] = useState('');
  const [tips, setTips] = useState('');

  // Conservation Status
  const [conservationCondition, setConservationCondition] = useState('Restored & Monitored');
  const [threatLevel, setThreatLevel] = useState('Low');
  const [conservationNotes, setConservationNotes] = useState('');

  // Historical Reference & Communities
  const [refTitle, setRefTitle] = useState('');
  const [refAuthor, setRefAuthor] = useState('');
  const [refYear, setRefYear] = useState('');
  const [refUrl, setRefUrl] = useState('');
  const [associatedCommunities, setAssociatedCommunities] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [contribRes, catRes, regRes] = await Promise.all([
          api.get('/contributions/my'),
          api.get('/categories'),
          api.get('/regions'),
        ]);
        if (contribRes.data?.contributions) setContributions(contribRes.data.contributions);
        if (catRes.data?.categories) {
          setCategories(catRes.data.categories);
          if (catRes.data.categories.length > 0) setCategoryId(catRes.data.categories[0]._id);
        }
        if (regRes.data?.regions) {
          setRegions(regRes.data.regions);
          if (regRes.data.regions.length > 0) setRegionId(regRes.data.regions[0]._id);
        }
      } catch (err) {
        console.error('Error loading historian data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Multi-Photo Handlers
  const handleAddPhoto = () => {
    setGalleryPhotos((prev) => [...prev, { url: '', caption: '', photographer: '' }]);
  };

  const handleRemovePhoto = (index) => {
    setGalleryPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePhotoChange = (index, field, value) => {
    setGalleryPhotos((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  // Helper: Load Quick Sample Template Photos for fast testing
  const handleLoadSamplePhotos = () => {
    setThumbnailUrl('https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80');
    setGalleryPhotos([
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
        caption: 'Panoramic exterior perspective illustrating monolithic stone excavation and cross profile.',
        photographer: 'Ethiopian Cultural Heritage Trust',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Connecting subterranean trenches and ceremonial passageway carved into solid rock.',
        photographer: 'UNESCO Archaeological Mission',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Sacred ceremonial interior chamber with ancient carved bas-relief icons and liturgical artifacts.',
        photographer: 'National Museum Archives',
      },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // Clean valid gallery photos
      const validGalleryPhotos = galleryPhotos.filter(
        (p) => p.url && p.url.trim() !== ''
      );

      // Selected region name
      const selectedReg = regions.find((r) => r._id === regionId);
      const regionName = selectedReg?.name?.en || 'Ethiopia';

      const payload = {
        title: { en: titleEn, om: titleOm, am: titleAm },
        summary: { en: summaryEn, om: summaryOm, am: summaryAm },
        descriptions: { en: descEn, om: '', am: '' },
        historicalBackground: { en: historyEn, om: '', am: '' },
        architecturalDetails: { en: architecturalEn, om: '', am: '' },
        culturalSignificance: { en: culturalSignificanceEn, om: '', am: '' },
        categoryId,
        regionId,
        recordType,
        location: {
          region: regionName,
          zone: zone.trim(),
          woreda: woreda.trim(),
          city: city.trim(),
          specificLocality: specificLocality.trim(),
          elevation: elevation.trim(),
          latitude: Number(latitude) || 9.03,
          longitude: Number(longitude) || 38.74,
        },
        thumbnailUrl: thumbnailUrl || (validGalleryPhotos[0]?.url || ''),
        galleryPhotos: validGalleryPhotos,
        panoramaUrl: panoramaUrl.trim(),
        audioUrl: audioUrl.trim(),
        visitingInfo: {
          bestTime: bestTime.trim(),
          openHours: openHours.trim(),
          entranceFee: entranceFee.trim(),
          tips: tips.trim(),
        },
        conservationStatus: {
          status: conservationCondition,
          threatLevel,
          conservationNotes: conservationNotes.trim(),
        },
        references: refTitle
          ? [
              {
                title: refTitle,
                author: refAuthor,
                year: refYear,
                url: refUrl,
              },
            ]
          : [],
        associatedCommunities: associatedCommunities
          ? associatedCommunities.split(',').map((c) => c.trim()).filter(Boolean)
          : [],
      };

      const res = await api.post('/contributions', {
        submissionType: 'new',
        submittedContent: payload,
        changeSummary: `New comprehensive historical contribution with ${validGalleryPhotos.length} gallery photos.`,
      });

      if (res.data?.success) {
        setSuccessMsg('Heritage record with multi-photo documentation submitted for archival peer review!');
        if (res.data.contribution) {
          setContributions((prev) => [res.data.contribution, ...prev]);
        }
        setTimeout(() => {
          setActiveTab('submissions');
          setSuccessMsg('');
        }, 2200);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error submitting heritage record.');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="badge badge-green"><CheckCircle2 size={12} /> Approved & Published</span>;
      case 'rejected':
        return <span className="badge badge-red"><AlertTriangle size={12} /> Rejected</span>;
      case 'changes_requested':
        return <span className="badge badge-gold"><Clock size={12} /> Changes Requested</span>;
      default:
        return <span className="badge badge-gold"><Clock size={12} /> Pending Archival Review</span>;
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Top Header Card */}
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
          borderLeft: '4px solid var(--gold-primary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
          <BrandLogo size={50} />
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '0.4rem' }}>
              Verified Historian Portal (FR-03, FR-13, FR-14)
            </div>
            <h1 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
              Welcome, {user?.fullName}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Document and preserve authentic Ethiopian heritage with multi-photo archival galleries, detailed architectural records, and precise geographic coordinates.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab(activeTab === 'new_record' ? 'submissions' : 'new_record')}
          className="btn btn-primary btn-sm"
        >
          {activeTab === 'new_record' ? <FileText size={16} /> : <PlusCircle size={16} />}
          <span>{activeTab === 'new_record' ? 'View My Submissions' : 'Submit New Heritage Record'}</span>
        </button>
      </div>

      {activeTab === 'submissions' ? (
        /* Submissions Queue */
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
              My Submitted Contributions ({contributions.length})
            </h3>
            <button onClick={() => setActiveTab('new_record')} className="btn btn-secondary btn-sm">
              <PlusCircle size={15} /> Add Another Record
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              Loading your archival contributions...
            </div>
          ) : contributions.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <FileText size={44} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                No submissions yet
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Start contributing new historical places, oral stories, or cultural traditions with photos and archival documentation.
              </p>
              <button onClick={() => setActiveTab('new_record')} className="btn btn-primary btn-sm">
                <PlusCircle size={15} /> Create First Submission
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contributions.map((c) => {
                const title = c.submittedContent?.title?.en || 'Heritage Contribution';
                const summary = c.submittedContent?.summary?.en || '';
                const photoCount = c.submittedContent?.galleryPhotos?.length || 0;
                const locality = c.submittedContent?.location?.city || c.submittedContent?.location?.specificLocality || '';

                return (
                  <div
                    key={c._id}
                    className="card-glass"
                    style={{
                      padding: '1.5rem',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flex: 1, minWidth: 'min(100%, 260px)' }}>
                      {c.submittedContent?.thumbnailUrl && (
                        <img
                          src={resolveBackendUrl(c.submittedContent.thumbnailUrl)}
                          alt={title}
                          style={{
                            width: '84px',
                            height: '84px',
                            objectFit: 'cover',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)',
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                          {getStatusBadge(c.submissionStatus)}
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Submitted: {new Date(c.submittedAt || c.createdAt).toLocaleDateString()}
                          </span>
                          {photoCount > 0 && (
                            <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>
                              <ImageIcon size={11} /> {photoCount} Photos
                            </span>
                          )}
                          {locality && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <MapPin size={11} /> {locality}
                            </span>
                          )}
                        </div>
                        <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '0.35rem' }}>
                          {title}
                        </h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                          {summary}
                        </p>
                      </div>
                    </div>

                    {c.reviewedAt && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-sub)', textAlign: 'right' }}>
                        Reviewed on {new Date(c.reviewedAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Create New Record Form */
        <div className="card-glass responsive-card-pad" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '0.35rem' }}>
                Submit Cultural Heritage Record
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Please provide authentic facts, archival photographs, and detailed geographic context. Submissions undergo peer review before publication (BR-05).
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadSamplePhotos}
              className="btn btn-secondary btn-sm"
              title="Auto-fill sample photo URLs for rapid testing"
            >
              <Sparkles size={14} color="var(--gold-primary)" />
              <span>Fill Sample Photo URLs</span>
            </button>
          </div>

          {successMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(4, 120, 87, 0.15)', border: '1px solid #047857', color: '#34d399', padding: '0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} /> {successMsg}
            </div>
          )}

          {errorMsg && (
            <div style={{ color: '#f87171', background: 'rgba(185, 28, 28, 0.15)', border: '1px solid #ef4444', padding: '0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* SECTION 1: Titles & Classification */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={17} /> 1. Title & Classification
              </h4>

              {/* Trilingual Titles */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Debre Damo Monastery"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Title (Afaan Oromoo)
                  </label>
                  <input
                    type="text"
                    placeholder="Maqaa Afaan Oromootiin"
                    value={titleOm}
                    onChange={(e) => setTitleOm(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Title (Amharic)
                  </label>
                  <input
                    type="text"
                    placeholder="የቅርሱ ስም በአማርኛ"
                    value={titleAm}
                    onChange={(e) => setTitleAm(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              {/* Category, Region, Record Type */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{localize(c.name, c.slug)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Region *
                  </label>
                  <select
                    value={regionId}
                    onChange={(e) => setRegionId(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  >
                    {regions.map((r) => (
                      <option key={r._id} value={r._id}>{localize(r.name, r.regionCode)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Record Type
                  </label>
                  <select
                    value={recordType}
                    onChange={(e) => setRecordType(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  >
                    <option value="historical_site">Historical Site</option>
                    <option value="culture_tradition">Culture & Tradition</option>
                    <option value="food_coffee">Food & Coffee</option>
                    <option value="music_arts">Music & Arts</option>
                    <option value="festival">Festival</option>
                    <option value="arts_crafts">Arts & Crafts</option>
                    <option value="language_literature">Language & Literature</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION 2: MULTI-PHOTO ARCHIVAL GALLERY (Requested by user) */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ImageIcon size={17} /> 2. Additional Photos & Visual Archival Gallery
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Add multiple photos that describe different angles, carvings, shrines, or cultural performances of this place.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddPhoto}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.82rem' }}
                >
                  <PlusCircle size={14} /> Add Another Photo
                </button>
              </div>

              {/* Primary Thumbnail */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Main Banner / Hero Thumbnail URL *
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              {/* Gallery List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={index}
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                        Additional Photo #{index + 1}
                      </span>
                      {galleryPhotos.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(index)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#f87171',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.78rem',
                          }}
                        >
                          <Trash2 size={13} /> Remove
                        </button>
                      )}
                    </div>

                    <div className="grid-2" style={{ gap: '0.75rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                          Photo Image URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={photo.url}
                          onChange={(e) => handlePhotoChange(index, 'url', e.target.value)}
                          style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                          Photographer / Archive Attribution
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Authority for Research & Conservation of Cultural Heritage"
                          value={photo.photographer}
                          onChange={(e) => handlePhotoChange(index, 'photographer', e.target.value)}
                          style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        Photo Caption (Description of what this photo shows)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Intricate Aksumite relief window frames and carved stone cornices..."
                        value={photo.caption}
                        onChange={(e) => handlePhotoChange(index, 'caption', e.target.value)}
                        style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                      />
                    </div>

                    {/* Thumbnail Preview */}
                    {photo.url && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
                        <img
                          src={photo.url}
                          alt="Preview"
                          onError={(e) => (e.target.style.display = 'none')}
                          style={{ width: '70px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)' }}
                        />
                        <span style={{ fontSize: '0.75rem', color: '#34d399' }}>✓ Live photo preview loaded</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Optional Virtual Tour & Audio */}
              <div className="grid-2" style={{ marginTop: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    360° Panorama URL (optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={panoramaUrl}
                    onChange={(e) => setPanoramaUrl(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Audio Recording / Liturgical Chant URL (optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={audioUrl}
                    onChange={(e) => setAudioUrl(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>
              </div>
            </div>

            {/* SECTION 3: COMPREHENSIVE & ADDITIONAL DESCRIPTIONS */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={17} /> 3. Additional Descriptions & Historical Background
              </h4>

              {/* Summaries */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Summary / Overview (English) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  placeholder="Concise overview summarizing what makes this heritage unique..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              {/* Comprehensive Cultural Description */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Cultural Description & Living Traditions
                </label>
                <textarea
                  rows={3}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  placeholder="Detail the cultural practices, folklore, and communal ceremonies..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              {/* Historical Background */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Historical Origin & Century of Creation
                </label>
                <textarea
                  rows={3}
                  value={historyEn}
                  onChange={(e) => setHistoryEn(e.target.value)}
                  placeholder="Chronicles of ruling monarchs, historical battles, dynasties, or origins..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              {/* Architectural Details (User requested additional description) */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Architectural & Structural Highlights (Masonry, Layout, Materials)
                </label>
                <textarea
                  rows={3}
                  value={architecturalEn}
                  onChange={(e) => setArchitecturalEn(e.target.value)}
                  placeholder="e.g. Carved straight down into monolithic volcanic basalt blocks without external bricks or mortar. Features subterranean catacombs and rainwater drainage channels..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              {/* Cultural Significance & Values */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Cultural Significance & Intangible Values
                </label>
                <textarea
                  rows={2}
                  value={culturalSignificanceEn}
                  onChange={(e) => setCulturalSignificanceEn(e.target.value)}
                  placeholder="Spiritual importance, UNESCO inscription value, and identity of local communities..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            {/* SECTION 4: GRANULAR GEOGRAPHIC & LOCATION DETAILS */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={17} /> 4. Granular Location & Geography (FR-03)
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Zone / Administrative Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. North Wollo"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Woreda / District
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lasta Woreda"
                    value={woreda}
                    onChange={(e) => setWoreda(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Town / City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lalibela"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Specific Locality / Ridge / Sanctuary
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Roha Volcanic Ridge"
                    value={specificLocality}
                    onChange={(e) => setSpecificLocality(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Elevation (meters above sea level)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2,500m"
                    value={elevation}
                    onChange={(e) => setElevation(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Coordinates (Lat, Long)
                  </label>
                  <div className="grid-2" style={{ gap: '0.5rem' }}>
                    <input
                      type="number"
                      step="0.0001"
                      placeholder="Lat"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                    />
                    <input
                      type="number"
                      step="0.0001"
                      placeholder="Long"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 5: VISITING INFORMATION & CONSERVATION */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={17} /> 5. Visiting Guidance & Conservation Status
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Best Time to Visit / Celebration Period
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. October to March during Genna festival"
                    value={bestTime}
                    onChange={(e) => setBestTime(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Daily 08:00 - 17:30"
                    value={openHours}
                    onChange={(e) => setOpenHours(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Entrance Fee / Accessibility
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. $50 USD for international guests"
                    value={entranceFee}
                    onChange={(e) => setEntranceFee(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Visitor Etiquette & Local Cultural Tips
                </label>
                <input
                  type="text"
                  placeholder="e.g. Slip-off shoes and shawls recommended when entering sanctified inner chapels..."
                  value={tips}
                  onChange={(e) => setTips(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Conservation Condition
                  </label>
                  <select
                    value={conservationCondition}
                    onChange={(e) => setConservationCondition(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="Restored & Monitored">Restored & Monitored</option>
                    <option value="Stable">Stable</option>
                    <option value="Good">Good</option>
                    <option value="Threatened">Threatened</option>
                    <option value="Active living heritage">Active living heritage</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Threat Level
                  </label>
                  <select
                    value={threatLevel}
                    onChange={(e) => setThreatLevel(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION 6: HISTORICAL REFERENCES & ASSOCIATED COMMUNITIES (BR-06) */}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={17} /> 6. Citations, Historical References & Communities (BR-06)
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Citation / Source Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. The Monolithic Churches of Lalibela"
                    value={refTitle}
                    onChange={(e) => setRefTitle(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Author / Academic Institution
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Mengistu Gobezie / UNESCO"
                    value={refAuthor}
                    onChange={(e) => setRefAuthor(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Year of Publication
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2004"
                    value={refYear}
                    onChange={(e) => setRefYear(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Associated Communities (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amhara, Orthodox Tewahedo Community, Local Pilgrims"
                  value={associatedCommunities}
                  onChange={(e) => setAssociatedCommunities(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>
            </div>

            {/* Form Submit Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                * All submitted archival records undergo peer review according to BR-05.
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem' }}
              >
                <PlusCircle size={18} />
                <span>{submitting ? 'Submitting to Review Board...' : 'Submit Heritage Record'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
