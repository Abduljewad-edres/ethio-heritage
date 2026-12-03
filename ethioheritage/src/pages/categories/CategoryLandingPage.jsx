import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Compass, Coffee, Music, Users, Calendar, Brush, BookOpen, Mic, ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import HeritageCard from '../../components/common/HeritageCard';

const CATEGORY_META = {
  'historical-places': {
    title: { en: 'Historical Places & Monuments', om: 'Bakkeewwan Seenaa', am: 'ታሪካዊ ቦታዎች እና ሀውልቶች' },
    heroImg: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1600&auto=format&fit=crop&q=80',
    icon: Compass,
    badge: 'Monolithic Churches, Castles & Ancient Ruins',
    desc: {
      en: 'Explore the architectural wonders of Ethiopia, from the rock-hewn wonders of Lalibela to the regal fortresses of Gondar and ancient stelae of Axum.',
      om: 'Manneen amantaa dhagaa Laalliballaa, gimbiiwwan Goondar fi siidaawwan Aksum daawwadhaa.',
      am: 'ከአለት ተፈልፍለው የተሰሩ የላሊበላ ድንቆችን፣ የጎንደር ቤተመንግሥታትንና ጥንታዊ የአክሱም ሀውልቶችን ይጎብኙ።',
    },
  },
  'cultures-traditions': {
    title: { en: 'Cultures & Traditions', om: 'Aadaa fi Duudhaa', am: 'ባህልና ወጎች' },
    heroImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1600&auto=format&fit=crop&q=80',
    icon: Users,
    badge: 'Indigenous Governance, Customs & Social Order',
    desc: {
      en: 'Documenting the rich social fabric of Ethiopia, including the egalitarian Gadaa democratic system, wedding rituals, and community harmony.',
      om: 'Sirna diimookiraasii Gadaa Oromoo, sirna gaa’elaa fi duudhaalee hawaasummaa Itoophiyaa.',
      am: 'የገዳ ዲሞክራሲያዊ ስርዓትን፣ የጋብቻ ስርዓቶችን እና የኢትዮጵያን የበለጸገ ባህላዊ እሴቶች ያስሱ።',
    },
  },
  'food-coffee': {
    title: { en: 'Food & Coffee Heritage', om: 'Nyaata fi Buna Aadaa', am: 'ምግብና የቡና ቅርስ' },
    heroImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1600&auto=format&fit=crop&q=80',
    icon: Coffee,
    badge: 'Culinary Traditions, Sourdough Injera & Buna Tetu',
    desc: {
      en: 'Celebrate the birthplace of coffee Arabica, the three sacred rounds of Buna Tetu (Abol, Tona, Bereka), teff injera, and flavorful national dishes.',
      om: 'Bakka dhaloota buna Arabikaa, sirna buna dhuguu (Abol, Toonaa, Barakaa) fi buddeena teeffii.',
      am: 'የቡና አረቢካ መገኛ ምድርን፣ ሶስቱን የቡና ዙሮች (አቦል፣ ቶና፣ በረካ)፣ የጤፍ እንጀራንና ተወዳጅ ባህላዊ ምግቦችን ያግኙ።',
    },
  },
  'music-arts': {
    title: { en: 'Music & Performing Arts', om: 'Muuziqaa fi Aartii', am: 'ሙዚቃና ትርዒት ጥበባት' },
    heroImg: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1600&auto=format&fit=crop&q=80',
    icon: Music,
    badge: 'Acoustic Instruments, Pentatonic Scales & Traditional Dances',
    desc: {
      en: 'Listen to the resonance of the Krar, Masenqo, and Kebero; feel the energy of Eskista shoulder dancing and regional ceremonial chants.',
      om: 'Sagalee Kiraaraa, Masanqoo, Kabaaroo fi sirba aadaa akka Dhichisaa fi Iskistaa.',
      am: 'የክራርና ማሲንቆ ልዩ ዜማዎችን፣ የአስደናቂውን እስክስታ ውዝዋዜ እና የቅዱስ ያሬድን የዜማ ቅኝቶች ይመርምሩ።',
    },
  },
  'festivals': {
    title: { en: 'Festivals & Celebrations', om: 'Ayyaanota Aadaa', am: 'በዓላትና ዝግጅቶች' },
    heroImg: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1600&auto=format&fit=crop&q=80',
    icon: Calendar,
    badge: 'UNESCO Inscribed Celebrations & Sacred Seasonal Gatherings',
    desc: {
      en: 'Experience the grandeur of Meskel bonfires, Timket epiphany processions, Irreecha thanksgiving by sacred waters, and Fichee-Chambalaalla.',
      om: 'Ayyaana Irreechaa, Masqalaa, Cuuphaa fi Fichee-Cambaalaallaa kabajaa olaanaadhaan.',
      am: 'የመስቀል ደመራን፣ የጥምቀት በዓልን፣ በሆራ አርሰዲ የሚከበረውን የኢሬቻ የምስጋና በዓልና ፊቼ ጫምባላላን ይወቁ።',
    },
  },
  'arts-crafts': {
    title: { en: 'Traditional Arts & Crafts', om: 'Hojii Harkaa fi Aartii', am: 'ባህላዊ ጥበባትና እደ-ጥበብ' },
    heroImg: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&auto=format&fit=crop&q=80',
    icon: Brush,
    badge: 'Handloom Weaving, Pottery, Filigree Crosses & Leatherwork',
    desc: {
      en: 'Honoring the mastery of Ethiopian artisans in handloom Shemma weaving, intricate silver crosses, pottery, and traditional architecture.',
      om: 'Ogummaa hojii harkaa uffata aadaa, dhoqee fi fannoo miidhagoo.',
      am: 'የሸማ ስራ ጥበብን፣ የብር መስቀሎች አሰራርን፣ የሸክላ ስራዎችን እና ባህላዊ የእደ-ጥበብ ቅርሶችን ያግኙ።',
    },
  },
  'languages-literature': {
    title: { en: 'Languages & Literature', om: 'Afaanota fi Barreeffama', am: 'ቋንቋዎችና ሥነ-ጽሑፍ' },
    heroImg: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&auto=format&fit=crop&q=80',
    icon: BookOpen,
    badge: 'Ancient Ge’ez Fidel, Indigenous Scripts & Proverbial Wisdom',
    desc: {
      en: 'Delve into the ancient Ge’ez script, Ethiopia’s linguistic diversity, historical manuscripts, philosophical proverbs, and modern literature.',
      om: 'Qubee Ge’ez, barreeffamoota seenaa, mammaaksota fi og-barruu afaanota Itoophiyaa.',
      am: 'የግዕዝ ፊደላትን፣ የጥንት የብራና መጽሐፍትን፣ የቋንቋዎች ብዝሃነትን እና ተረቶችና ምሳሌያዊ አነጋገሮችን ይመርምሩ።',
    },
  },
};

export default function CategoryLandingPage() {
  const { slug } = useParams();
  const { language, localize, t } = useLanguage();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const meta = CATEGORY_META[slug] || {
    title: { en: 'Cultural Domain', om: 'Dhaala Aadaa', am: 'የባህል ዘርፍ' },
    heroImg: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1600&auto=format&fit=crop&q=80',
    badge: 'Ethiopian Cultural Heritage',
    desc: { en: 'Discover verified cultural records preserving Ethiopia’s traditions.', om: 'Dhaala aadaa Itoophiyaa daawwadhaa.', am: 'የኢትዮጵያን ባህላዊ ቅርሶች ያስሱ።' },
  };

  useEffect(() => {
    const fetchCategoryRecords = async () => {
      setLoading(true);
      try {
        const res = await api.get('/heritage', { params: { category: slug } });
        if (res.data?.records) {
          setRecords(res.data.records);
        }
      } catch (err) {
        console.error('Error fetching category records:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryRecords();
  }, [slug]);

  const pageTitle = meta.title?.[language] || meta.title?.en;
  const pageDesc = meta.desc?.[language] || meta.desc?.en;

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '6rem' }}>
      {/* Category Hero Banner */}
      <section
        style={{
          position: 'relative',
          padding: '5rem 1.5rem',
          backgroundImage: `linear-gradient(to bottom, rgba(13, 15, 20, 0.75) 0%, rgba(13, 15, 20, 0.95) 100%), url(${meta.heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          marginBottom: '3rem',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container" style={{ maxWidth: '850px' }}>
          <Link
            to="/explore"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--gold-primary)',
              fontSize: '0.88rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}
          >
            <ArrowLeft size={16} /> {t('backToExplore')}
          </Link>

          <div className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
            {meta.badge}
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
            {pageTitle}
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#d1d5db', lineHeight: 1.7 }}>
            {pageDesc}
          </p>
        </div>
      </section>

      {/* Records Grid */}
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <span>Displaying <strong>{records.length}</strong> cultural records</span>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            {t('loading')}
          </div>
        ) : records.length === 0 ? (
          <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              No Records Yet
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Our verified historians are actively documenting records in this category.
            </p>
            <Link to="/explore" className="btn btn-primary btn-sm">
              Browse All Heritage
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.75rem' }}>
            {records.map((record) => (
              <HeritageCard key={record._id || record.id} record={record} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

