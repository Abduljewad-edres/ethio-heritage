import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="container animate-fade-in" style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 1rem' }}>
      <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-primary)', marginBottom: '1.5rem' }}>
        <Compass size={36} />
      </div>
      <h1 className="font-display" style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
        404
      </h1>
      <h2 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--gold-primary)', marginBottom: '1rem' }}>
        Heritage Location Not Found
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '480px', marginBottom: '2rem' }}>
        The cultural site, oral story, or archive page you are looking for may have been relocated or is under archival revision.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} /> Return to Homepage
      </Link>
    </div>
  );
}

