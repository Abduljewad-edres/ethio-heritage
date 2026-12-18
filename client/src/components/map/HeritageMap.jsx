import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Compass, Eye, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveBackendUrl } from '../../services/api';

// Fix Leaflet marker icons in React Vite bundler
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Gold Pin Icon for Heritage Sites
const customHeritageIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function HeritageMap({ records = [], height = '560px' }) {
  const { localize } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Filter records that have valid geographic coordinates
  const locatableRecords = records.filter(
    (r) =>
      r.location &&
      typeof r.location.latitude === 'number' &&
      typeof r.location.longitude === 'number' &&
      r.location.latitude !== 0
  );

  const filteredRecords = locatableRecords.filter((r) => {
    if (selectedCategory !== 'all') {
      const catSlug = r.categoryId?.slug || r.categoryId;
      if (catSlug !== selectedCategory) return false;
    }
    if (selectedRegion !== 'all') {
      const regCode = r.regionId?.regionCode || r.regionId;
      if (regCode !== selectedRegion) return false;
    }
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
      {/* Map Filter Controls Bar */}
      <div
        className="card-glass"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.85rem 1.25rem',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={18} color="var(--gold-primary)" />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            Showing {filteredRecords.length} Geocoded Heritage Sites in Ethiopia
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
            }}
          >
            <option value="all">All Cultural Domains</option>
            <option value="historical-places">Historical Places</option>
            <option value="cultures-traditions">Cultures & Traditions</option>
            <option value="food-coffee">Food & Coffee</option>
            <option value="festivals">Festivals</option>
            <option value="music-arts">Music & Arts</option>
          </select>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
            }}
          >
            <option value="all">All Regional States</option>
            <option value="AA">Addis Ababa</option>
            <option value="OR">Oromia</option>
            <option value="AM">Amhara</option>
            <option value="TG">Tigray</option>
            <option value="HR">Harari</option>
            <option value="SD">Sidama</option>
            <option value="SE">South Ethiopia / Konso</option>
          </select>
        </div>
      </div>

      {/* Map Viewport */}
      <div style={{ height, width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-gold)' }}>
        <MapContainer
          center={[9.145, 40.4897]}
          zoom={6}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          {/* CartoDB Dark Matter tiles or standard OSM */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {filteredRecords.map((record) => {
            const title = localize(record.title, 'Historical Place');
            const summary = localize(record.summary, '');
            const region = localize(record.regionId?.name, record.location?.region || 'Ethiopia');

            return (
              <Marker
                key={record._id || record.id}
                position={[record.location.latitude, record.location.longitude]}
                icon={customHeritageIcon}
              >
                <Popup>
                  <div style={{ width: '220px', padding: '0.25rem' }}>
                    {record.thumbnailUrl && (
                      <img
                        src={resolveBackendUrl(record.thumbnailUrl)}
                        alt={title}
                        style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.5rem' }}
                      />
                    )}
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.25rem', color: '#fff' }}>
                      {title}
                    </h4>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} /> {record.location.city || region}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: '#9ca3af', marginBottom: '0.75rem', lineHeight: 1.4 }}>
                      {summary.slice(0, 90)}...
                    </p>
                    <Link
                      to={`/heritage/${record.slug || record._id}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--gold-primary)',
                      }}
                    >
                      <span>Explore Heritage</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}

