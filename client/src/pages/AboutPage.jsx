import React, { useState, useEffect } from 'react';
import { Compass, ShieldCheck, Globe, Users, Sparkles, Award } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { language, t } = useLanguage();
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await api.get('/about');
        if (res.data?.about) {
          setAboutData(res.data.about);
        }
      } catch (err) {
        console.warn('Failed to fetch dynamic about content:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  const getLocalized = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    return obj[language] || obj.en || fallback;
  };

  const tagline = getLocalized(aboutData?.tagline, t('heroTagline'));
  const vision = getLocalized(
    aboutData?.vision,
    "Heritage360 is Ethiopia's premier digital cultural ecosystem, connecting indigenous memories, living traditions, and world-heritage architectural wonders with global audiences, researchers, and future generations."
  );
  const sections = aboutData?.sections || [
    {
      id: 'purpose',
      title: {
        en: '1. Purpose & Vision',
        om: '1. Kaayyoo fi Ergama Guddaa',
        am: '1. ዓላማና ዋነኛ ተልዕኮ',
      },
      content: {
        en: "Heritage360 is a premier, web-based digital cultural platform dedicated to preserving, documenting, exploring, and celebrating Ethiopia's extraordinary historical and intangible heritage. Ethiopia is home to thousands of years of continuous civilization, diverse languages, architectural wonders, and communal wisdom.",
        om: 'Aadaa fi seenaa Itoophiyaa naannoolee hundaa keessatti walitti qabuu, galmeessuu fi dhaloota dhufuliif dabarsuu.',
        am: 'በሁሉም የሀገራችን ክልሎች የሚገኙ የጥበብ፣ የታሪክ፣ የቋንቋ እና የባህል ቅርሶችን ሳይበረዙ ለቀጣዩ ትውልድ በዲጂታል ቴክኖሎጂ ማቆየት።',
      },
    },
    {
      id: 'trilingual',
      title: {
        en: '2. Native Trilingual Foundation',
        om: '2. Hundee Afaanii Sadii',
        am: '2. የሶስት ቋንቋዎች ተደራሽነት',
      },
      content: {
        en: 'Language carries cultural memory. Heritage360 is built natively in English, Afaan Oromoo, and Amharic with independent translation workflows and indigenous Ge\'ez and Latin orthography preservation.',
        om: 'Afaan mallattoo aadaati. Heritage360 guutummaatti Afaan Oromoo, Afaan Ingilizii fi Afaan Amaaraatiin qophaa’e.',
        am: 'ቋንቋ የታሪክና የባህል ማኅደር በመሆኑ ሄሪቴጅ360 በእንግሊዝኛ፣ በአፋን ኦሮሞና በአማርኛ ቋንቋዎች የተሟላ አገልግሎት ይሰጣል።',
      },
    },
    {
      id: 'verification',
      title: {
        en: '3. Rigorous Content Verification (BR-02)',
        om: '3. Mirkaneessa Qulqullina Seenaa',
        am: '3. ጥብቅ የታሪክና የመረጃ ማረጋገጫ ስርዓት',
      },
      content: {
        en: 'To prevent historical distortions, every heritage record and oral story is vetted by certified historians and authorized cultural institutions before public archiving.',
        om: 'Dogoggora seenaa ittisuuf ogeeyyii seenaa fi dhaabbilee aadaatiin qoramee erga mirkanaa’ee booda maxxanfama.',
        am: 'የታሪክ መዛባትን ለመከላከል ሁሉም ይዘቶች በታሪክ ተመራማሪዎችና በባህል ተቋማት ተገምግመው ትክክለኛነታቸው ከተረጋገጠ በኋላ ብቻ ይታተማሉ።',
      },
    },
  ];

  const pillars = aboutData?.pillars || [
    { label: 'Verified Sites', value: '1,200+', subtext: 'UNESCO & National Monoliths' },
    { label: 'Oral Archives', value: '3,500+', subtext: 'Living Elder Voices' },
    { label: 'Virtual Tours', value: '360° HD', subtext: 'Equirectangular Spheres' },
    { label: 'Active Historians', value: '180+', subtext: 'Certified Researchers' },
  ];

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '3rem', paddingBottom: '6rem', maxWidth: '880px' }}>
      {/* Brand Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #f59e0b, #b45309)', margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Compass size={32} color="#111827" />
        </div>
        <div className="badge badge-gold" style={{ marginBottom: '0.6rem' }}>
          Digital Cultural Heritage Ecosystem
        </div>
        <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
          About Heritage360
        </h1>
        <p style={{ color: 'var(--gold-primary)', fontSize: '1.1rem', fontStyle: 'italic', maxWidth: '680px', margin: '0 auto' }}>
          "{tagline}"
        </p>
      </div>

      {/* Main Glass Card */}
      <div className="card-glass responsive-card-pad" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', fontSize: '1rem', color: '#d1d5db', lineHeight: 1.8 }}>
        {/* Dynamic Sections */}
        {sections.map((section, idx) => (
          <div key={section.id || idx}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', marginBottom: '0.75rem' }}>
              {getLocalized(section.title)}
            </h2>
            <p>{getLocalized(section.content)}</p>
          </div>
        ))}

        {/* Vision Highlight Card */}
        {vision && (
          <div style={{ background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.12), rgba(16, 185, 129, 0.08))', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)', padding: '1.5rem', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              <Sparkles size={16} /> Curatorial Vision
            </div>
            <p style={{ color: '#f3f4f6', fontStyle: 'italic', margin: 0 }}>
              {vision}
            </p>
          </div>
        )}

        {/* Pillars / Key Metrics */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          {pillars.map((pillar, idx) => (
            <div key={idx} style={{ textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gold-primary)', marginBottom: '0.2rem' }}>
                {pillar.value}
              </div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>
                {pillar.label}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {pillar.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
