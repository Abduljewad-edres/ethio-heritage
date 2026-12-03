import React, { useState, useEffect } from 'react';
import {
  Compass,
  Save,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';
import api from '../../../services/api';

export default function AdminAboutManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [taglineEn, setTaglineEn] = useState('');
  const [taglineOm, setTaglineOm] = useState('');
  const [taglineAm, setTaglineAm] = useState('');

  const [visionEn, setVisionEn] = useState('');
  const [visionOm, setVisionOm] = useState('');
  const [visionAm, setVisionAm] = useState('');

  const [sections, setSections] = useState([
    {
      id: 'purpose',
      title: { en: '1. Purpose & Core Mission', om: '', am: '' },
      content: { en: '', om: '', am: '' },
    },
    {
      id: 'trilingual',
      title: { en: '2. Native Trilingual Foundation', om: '', am: '' },
      content: { en: '', om: '', am: '' },
    },
    {
      id: 'verification',
      title: { en: '3. Rigorous Content Verification (BR-02)', om: '', am: '' },
      content: { en: '', om: '', am: '' },
    },
  ]);

  const [pillars, setPillars] = useState([
    { label: 'Verified Sites', value: '1,200+', subtext: 'UNESCO & National Monoliths' },
    { label: 'Oral Archives', value: '3,500+', subtext: 'Living Elder Voices' },
    { label: 'Virtual Tours', value: '360° HD', subtext: 'Equirectangular Spheres' },
    { label: 'Active Historians', value: '180+', subtext: 'Certified Researchers' },
  ]);

  const fetchAbout = async () => {
    setLoading(true);
    try {
      const res = await api.get('/about');
      if (res.data?.about) {
        const a = res.data.about;
        setTaglineEn(a.tagline?.en || '');
        setTaglineOm(a.tagline?.om || '');
        setTaglineAm(a.tagline?.am || '');

        setVisionEn(a.vision?.en || '');
        setVisionOm(a.vision?.om || '');
        setVisionAm(a.vision?.am || '');

        if (Array.isArray(a.sections) && a.sections.length > 0) {
          setSections(a.sections);
        }
        if (Array.isArray(a.pillars) && a.pillars.length > 0) {
          setPillars(a.pillars);
        }
      }
    } catch (err) {
      console.error('Error loading about settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleSectionChange = (idx, field, lang, value) => {
    setSections((prev) => {
      const copy = [...prev];
      copy[idx] = {
        ...copy[idx],
        [field]: {
          ...copy[idx][field],
          [lang]: value,
        },
      };
      return copy;
    });
  };

  const handlePillarChange = (idx, field, value) => {
    setPillars((prev) => {
      const copy = [...prev];
      copy[idx] = {
        ...copy[idx],
        [field]: value,
      };
      return copy;
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        tagline: { en: taglineEn, om: taglineOm, am: taglineAm },
        vision: { en: visionEn, om: visionOm, am: visionAm },
        sections,
        pillars,
      };

      const res = await api.put('/about', payload);
      if (res.data?.success) {
        setSuccessMsg('About Us page content updated successfully and published live!');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to update About page content.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        Loading About Us page configuration...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>
            <Compass size={16} /> Discovery Tool: About Us Page Configuration
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0' }}>
            Public "About Us" Content Editor
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Dynamically update the platform vision, trilingual missions, core pillars, and architectural narrative displayed on <strong>/about</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href="/about"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <ExternalLink size={14} /> Preview Live /about Page
          </a>
        </div>
      </div>

      {errorMsg && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
          <AlertCircle size={16} /> {errorMsg}
        </div>
      )}

      {successMsg && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid #34d399', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
          <CheckCircle2 size={16} /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Section 1: Tagline */}
        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} color="var(--gold-primary)" /> Hero Tagline & Moto
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Tagline (English)
              </label>
              <textarea
                rows={2}
                value={taglineEn}
                onChange={(e) => setTaglineEn(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Tagline (Afaan Oromoo)
              </label>
              <textarea
                rows={2}
                value={taglineOm}
                onChange={(e) => setTaglineOm(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Tagline (Amharic)
              </label>
              <textarea
                rows={2}
                value={taglineAm}
                onChange={(e) => setTaglineAm(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Curatorial Vision */}
        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={18} color="#34d399" /> Curatorial Ecosystem Vision
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Vision (English)
              </label>
              <textarea
                rows={3}
                value={visionEn}
                onChange={(e) => setVisionEn(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Vision (Afaan Oromoo)
              </label>
              <textarea
                rows={3}
                value={visionOm}
                onChange={(e) => setVisionOm(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Vision (Amharic)
              </label>
              <textarea
                rows={3}
                value={visionAm}
                onChange={(e) => setVisionAm(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Dynamic Editorial Sections */}
        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={18} color="#60a5fa" /> Public Editorial Content Sections ({sections.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {sections.map((sec, idx) => (
              <div key={idx} style={{ background: 'var(--bg-deep)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <span className="badge badge-gold" style={{ fontSize: '0.75rem', marginBottom: '0.75rem' }}>
                  Section #{idx + 1}
                </span>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Section Heading (English)
                    </label>
                    <input
                      type="text"
                      value={sec.title?.en || ''}
                      onChange={(e) => handleSectionChange(idx, 'title', 'en', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Heading (Afaan Oromoo)
                    </label>
                    <input
                      type="text"
                      value={sec.title?.om || ''}
                      onChange={(e) => handleSectionChange(idx, 'title', 'om', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Heading (Amharic)
                    </label>
                    <input
                      type="text"
                      value={sec.title?.am || ''}
                      onChange={(e) => handleSectionChange(idx, 'title', 'am', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Body Text (English)
                    </label>
                    <textarea
                      rows={3}
                      value={sec.content?.en || ''}
                      onChange={(e) => handleSectionChange(idx, 'content', 'en', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Body Text (Afaan Oromoo)
                    </label>
                    <textarea
                      rows={3}
                      value={sec.content?.om || ''}
                      onChange={(e) => handleSectionChange(idx, 'content', 'om', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                      Body Text (Amharic)
                    </label>
                    <textarea
                      rows={3}
                      value={sec.content?.am || ''}
                      onChange={(e) => handleSectionChange(idx, 'content', 'am', e.target.value)}
                      style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Pillars & Metrics */}
        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} color="#a855f7" /> Core Impact Metrics & Pillars
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {pillars.map((pil, idx) => (
              <div key={idx} style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    Metric Value
                  </label>
                  <input
                    type="text"
                    value={pil.value}
                    onChange={(e) => handlePillarChange(idx, 'value', e.target.value)}
                    style={{ width: '100%', padding: '0.45rem 0.65rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: 'var(--gold-primary)', fontWeight: 800, fontSize: '0.95rem' }}
                  />
                </div>
                <div style={{ marginBottom: '0.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    Label Title
                  </label>
                  <input
                    type="text"
                    value={pil.label}
                    onChange={(e) => handlePillarChange(idx, 'label', e.target.value)}
                    style={{ width: '100%', padding: '0.45rem 0.65rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.82rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    Subtext
                  </label>
                  <input
                    type="text"
                    value={pil.subtext}
                    onChange={(e) => handlePillarChange(idx, 'subtext', e.target.value)}
                    style={{ width: '100%', padding: '0.45rem 0.65rem', borderRadius: 'var(--radius-sm)', background: '#111827', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.8rem' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button type="submit" disabled={saving} className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '0.95rem' }}>
            <Save size={17} />
            <span>{saving ? 'Publishing Updates...' : 'Save & Publish Changes to /about'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

