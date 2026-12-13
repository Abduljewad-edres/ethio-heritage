import React, { useEffect, useState } from 'react';
import { MapPin, Compass, Eye, ArrowRight, Layers } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import HeritageMap from '../components/map/HeritageMap';

export default function InteractiveMapPage() {
  const { t, localize } = useLanguage();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeocodedRecords = async () => {
      setLoading(true);
      try {
        const res = await api.get('/heritage', { params: { hasLocation: 'true' } });
        if (res.data?.records) {
          setRecords(res.data.records);
        }
      } catch (err) {
        console.error('Error loading map records:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGeocodedRecords();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
          Cartographic Heritage Discovery (FR-11)
        </div>
        <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.4rem)', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
          {t('interactiveMap')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '750px' }}>
          Explore Ethiopia’s cultural landmarks by geographic coordinates. Click any pin to inspect the site photo, regional classification, and in-depth historical records.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
          {t('loading')}
        </div>
      ) : (
        <HeritageMap records={records} height="clamp(380px, 68vh, 720px)" />
      )}
    </div>
  );
}

