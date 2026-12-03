import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Heart, Globe, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ background: '#0a0c10', borderTop: '1px solid var(--border-subtle)', marginTop: '4rem', padding: '4rem 0 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Column 1: Brand & Purpose */}
          <div style={{ maxWidth: '340px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'linear-gradient(135deg, #f59e0b, #b45309)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Compass size={20} color="#111827" />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>
                HERITAGE<span style={{ color: 'var(--gold-primary)' }}>360</span>
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              {t('footerDesc')}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--gold-primary)' }}>
              <ShieldCheck size={16} />
              <span>{t('unescoNote')}</span>
            </div>
          </div>

          {/* Column 2: Cultural Categories */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('exploreCategories')}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li><Link to="/category/historical-places" style={{ transition: 'color 0.2s' }}>{t('historicalPlaces')}</Link></li>
              <li><Link to="/category/cultures-traditions">{t('cultures')}</Link></li>
              <li><Link to="/category/food-coffee">{t('foodCoffee')}</Link></li>
              <li><Link to="/category/music-arts">{t('musicArts')}</Link></li>
              <li><Link to="/category/festivals">{t('festivals')}</Link></li>
              <li><Link to="/category/arts-crafts">{t('artsCrafts')}</Link></li>
              <li><Link to="/category/languages-literature">{t('languagesLit')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Interactive Experiences */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Discovery Tools
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li><Link to="/map">{t('interactiveMap')}</Link></li>
              <li><Link to="/virtual-tours" style={{ color: '#34d399', fontWeight: 600 }}>{t('virtualTours')}</Link></li>
              <li><Link to="/stories">{t('stories')}</Link></li>
              <li><Link to="/quizzes">{t('quizzes')}</Link></li>
              <li><Link to="/about">{t('about')}</Link></li>
              <li><Link to="/contact">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Column 4: Preserving Living Heritage */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('joinAsContributor')}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {t('contributorCta')}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/register?role=historian" className="btn btn-outline btn-sm" style={{ width: '100%', textAlign: 'center' }}>
                {t('applyAsHistorian')}
              </Link>
              <Link to="/register?role=institution" className="btn btn-secondary btn-sm" style={{ width: '100%', textAlign: 'center' }}>
                {t('registerInstitution')}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-sub)' }}>
          <div>
            © {new Date().getFullYear()} Heritage360. {t('allRightsReserved')}
          </div>
          <div style={{ fontStyle: 'italic', color: 'var(--gold-primary)' }}>
            "{t('heroTagline')}"
          </div>
        </div>
      </div>
    </footer>
  );
}

