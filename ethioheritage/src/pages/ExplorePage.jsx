import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Grid, Map, X, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import HeritageCard from '../components/common/HeritageCard';
import HeritageMap from '../components/map/HeritageMap';

export default function ExplorePage() {
  const { t, localize } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  // Query states from searchParams or defaults
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const region = searchParams.get('region') || '';
  const recordType = searchParams.get('recordType') || '';

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [catRes, regRes] = await Promise.all([
          api.get('/categories'),
          api.get('/regions'),
        ]);
        if (catRes.data?.categories) setCategories(catRes.data.categories);
        if (regRes.data?.regions) setRegions(regRes.data.regions);
      } catch (err) {
        console.error('Error loading filters:', err);
      }
    };
    fetchFilters();
  }, []);

  useEffect(() => {
    const fetchRecords = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search) params.search = search;
        if (category) params.category = category;
        if (region) params.region = region;
        if (recordType) params.recordType = recordType;

        const res = await api.get('/heritage', { params });
        if (res.data?.records) {
          setRecords(res.data.records);
        }
      } catch (err) {
        console.error('Error fetching records:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecords();
  }, [search, category, region, recordType]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = Boolean(search || category || region || recordType);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
          {t('explore')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '700px' }}>
          Discover the complete living repository of Ethiopia’s historical landmarks, cultural traditions, languages, food heritage, and oral histories.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div
        className="card-glass"
        style={{
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Row 1: Search bar + View Toggle */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              flex: 1,
              minWidth: '280px',
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-deep)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.5rem 0.85rem',
            }}
          >
            <Search size={18} color="var(--gold-primary)" style={{ marginRight: '0.5rem' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => updateParam('search', e.target.value)}
              placeholder={t('searchPlaceholder')}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '0.9rem',
              }}
            />
            {search && (
              <button onClick={() => updateParam('search', '')} style={{ color: 'var(--text-muted)' }}>
                <X size={16} />
              </button>
            )}
          </div>

          {/* Grid vs Map Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: viewMode === 'grid' ? '#111827' : 'var(--text-muted)',
                background: viewMode === 'grid' ? 'var(--gold-primary)' : 'transparent',
              }}
            >
              <Grid size={15} /> Grid
            </button>
            <button
              onClick={() => setViewMode('map')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: viewMode === 'map' ? '#111827' : 'var(--text-muted)',
                background: viewMode === 'map' ? 'var(--gold-primary)' : 'transparent',
              }}
            >
              <Map size={15} /> Map View
            </button>
          </div>
        </div>

        {/* Row 2: Dropdowns */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <select
            value={category}
            onChange={(e) => updateParam('category', e.target.value)}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.88rem',
            }}
          >
            <option value="">{t('filterByCategory')}</option>
            {categories.map((c) => (
              <option key={c._id || c.slug} value={c.slug}>
                {localize(c.name, c.slug)}
              </option>
            ))}
          </select>

          <select
            value={region}
            onChange={(e) => updateParam('region', e.target.value)}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.88rem',
            }}
          >
            <option value="">{t('filterByRegion')}</option>
            {regions.map((r) => (
              <option key={r._id || r.regionCode} value={r.regionCode}>
                {localize(r.name, r.regionCode)}
              </option>
            ))}
          </select>

          <select
            value={recordType}
            onChange={(e) => updateParam('recordType', e.target.value)}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.88rem',
            }}
          >
            <option value="">{t('filterByType')}</option>
            <option value="historical_site">Historical Places & Monuments</option>
            <option value="culture_tradition">Cultures & Social Customs</option>
            <option value="food_coffee">Food & Coffee Tradition</option>
            <option value="music_arts">Music & Performing Arts</option>
            <option value="festival">Festivals & Celebrations</option>
            <option value="arts_crafts">Traditional Arts & Crafts</option>
            <option value="language_literature">Languages & Literature</option>
          </select>

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.82rem',
                color: 'var(--red-terracotta)',
                background: 'rgba(185, 28, 28, 0.15)',
                padding: '0.45rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                marginLeft: 'auto',
              }}
            >
              <X size={14} /> Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Section */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          {t('loading')}
        </div>
      ) : records.length === 0 ? (
        <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <Search size={48} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {t('noResults')}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Try adjusting your search keywords or clearing active filters.
          </p>
          <button onClick={clearAllFilters} className="btn btn-primary btn-sm">
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <HeritageMap records={records} height="650px" />
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Found <strong>{records.length}</strong> published heritage records</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.75rem' }}>
            {records.map((record) => (
              <HeritageCard key={record._id || record.id} record={record} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

