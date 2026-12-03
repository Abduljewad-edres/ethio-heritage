import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  Sparkles,
  Volume2,
  Video,
  X,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import api from '../../../services/api';

const STORY_PRESETS = [
  {
    name: 'Oromo Gadaa Democratic Transfer',
    title: {
      en: 'The Sacred Baallii Power Handover Ceremony',
      om: 'Sirna Baallii Wal-Harkaa Fuudhiinsa Gadaa',
      am: 'የገዳ ሥርዓት የባሊ የሥልጣን ርክክብ ታሪክ',
    },
    narratorName: 'Abbaa Gadaa Gobana & Elders Council',
    location: 'Odaa Bultum & Odaa Nabee, Oromia',
    text: {
      en: 'Every eight years, under the shade of the sacred Sycamore tree (Odaa), the incumbent Abbaa Gadaa and his ruling class transfer the Baallii (ostrich feather and ceremonial staff) peacefully to the incoming generation class. There are no elections contested through bloodshed; the transition represents cosmic balance and social equality.',
      om: 'Waggaa saddeet saddeetiin, gaaddisa Odaa jalatti, Abbaan Gadaa baallii nagaan dhaloota haaraatti dabarsa. Kun mallattoo tokkummaa, wal-qixxummaa fi nagaa Oromooti.',
      am: 'በየስምንት ዓመቱ በቅዱሱ የኦዳ ዛፍ ጥላ ስር አባ ገዳውና የጉባኤ አባላቱ የባሊን የሥልጣን ምልክት በታላቅ ሰላምና ሥርዓት ለአዲሱ ትውልድ ያስረክባሉ።',
    },
    language: 'en',
    audioUrl: 'https://example.com/audio/gadaa_handover.mp3',
    sourceInformation: 'Transcribed from oral testimonies recorded during the 2021 Gadaa handover.',
  },
  {
    name: 'Harari Bookbinding Lore',
    title: {
      en: 'The Master Bookbinders of Harar Jugol',
      om: 'Ogeeyyii Galmee Seenaa Magaalaa Harar',
      am: 'የሐረር ጁጎል ጥንታዊ የመጻሕፍት ጥረዛ ጥበብ',
    },
    narratorName: 'Uztaz Ahmed Zaki',
    location: 'Harar Jugol Historic Walled City',
    text: {
      en: 'Within the winding alleys of Harar Jugol, artisans have bound illuminated manuscripts using hand-tanned goatskin, vegetable dyes, and geometric gold embossing for over five centuries. Each manuscript cover carries prayers for the preservation of knowledge against fire and water.',
      om: 'Magaalaa Harar Jugol keessatti, ogeeyyiin jaarraa shaniif gogaa re’eetti fayyadamuun kitaabban seenaa fi amantaa miidhagsanii hojjachaa turan.',
      am: 'በሐረር ጁጎል ጥንታዊ ጎዳናዎች ውስጥ ለከፊለ ዘመናት በእጅ በተዘጋጀ የፍየል ቆዳ፣ የተፈጥሮ ቀለሞች እና በወርቅ ጥልፍ ጥንታዊ የብራና መጻሕፍት ሲጠረዙ ኖረዋል።',
    },
    language: 'en',
    audioUrl: 'https://example.com/audio/harari_bookbinding.mp3',
    sourceInformation: 'Harari Cultural Bureau Oral Heritage Collection.',
  },
  {
    name: 'Lalibela Subterranean Legends',
    title: {
      en: 'The Celestial Builders of Roha',
      om: 'Ijaartota Samii Manneen Amantaa Laalliballaa',
      am: 'የላሊበላ ውቅር አብያተ ክርስቲያናት ጥንታዊ አፈ ታሪክ',
    },
    narratorName: 'Memhir Haile Selassie & Kesis Gabriel',
    location: 'Lalibela, Amhara',
    text: {
      en: 'Oral church chronicles recount that during the reign of King Lalibela, human stonemasons worked unceasingly during the sunlight hours chiseling solid volcanic tuff. By night, celestial beings continued the masonry work at double the speed, completing the 11 monoliths in just 24 years.',
      om: 'Akka seenaan afaanii ibsutti, bara Mootii Laalliballaa guyyaa namoonni qotanii yoo ijaaran, halkan immoo maleeykonni dachaadhaan ijaaraa turan jedhama.',
      am: 'በቤተክርስቲያን የቃል ትውፊት መሠረት፣ በንጉሥ ላሊበላ ዘመን በቀን የሰው ልጆች ድንጋዩን ሲፈልፍሉ ውለው በሌሊት ደግሞ መላእክት በዕጥፍ ፍጥነት ሥራውን በማከናወን 11ዱንም ውቅር አብያተ ክርስቲያናት በ24 ዓመታት ውስጥ አጠናቀዋል።',
    },
    language: 'en',
    audioUrl: 'https://example.com/audio/lalibela_legends.mp3',
    sourceInformation: 'Monastic oral archives of Bete Maryam and Bete Giyorgis.',
  },
];

export default function AdminStoriesManager() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState(null);

  // Form states
  const [titleEn, setTitleEn] = useState('');
  const [titleOm, setTitleOm] = useState('');
  const [titleAm, setTitleAm] = useState('');
  const [narratorName, setNarratorName] = useState('');
  const [narratorConsent, setNarratorConsent] = useState(true);
  const [location, setLocation] = useState('');
  const [language, setLanguage] = useState('en');
  const [audioUrl, setAudioUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [sourceInformation, setSourceInformation] = useState('');
  const [accessLevel, setAccessLevel] = useState('public');
  const [textEn, setTextEn] = useState('');
  const [textOm, setTextOm] = useState('');
  const [textAm, setTextAm] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchStories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/stories?includeRestricted=true');
      if (res.data?.stories) {
        setStories(res.data.stories);
      }
    } catch (err) {
      console.error('Error fetching stories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const openAddModal = () => {
    setEditingStory(null);
    setTitleEn('');
    setTitleOm('');
    setTitleAm('');
    setNarratorName('');
    setNarratorConsent(true);
    setLocation('');
    setLanguage('en');
    setAudioUrl('');
    setVideoUrl('');
    setSourceInformation('');
    setAccessLevel('public');
    setTextEn('');
    setTextOm('');
    setTextAm('');
    setErrorMsg('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const openEditModal = (story) => {
    setEditingStory(story);
    setTitleEn(story.title?.en || (typeof story.title === 'string' ? story.title : ''));
    setTitleOm(story.title?.om || '');
    setTitleAm(story.title?.am || '');
    setNarratorName(story.narratorName || '');
    setNarratorConsent(story.narratorConsent !== false);
    setLocation(story.collectionLocation || '');
    setLanguage(story.language || 'en');
    setAudioUrl(story.audioUrl || '');
    setVideoUrl(story.videoUrl || '');
    setSourceInformation(story.sourceInformation || '');
    setAccessLevel(story.accessLevel || 'public');
    setTextEn(story.storyText?.en || (typeof story.storyText === 'string' ? story.storyText : ''));
    setTextOm(story.storyText?.om || '');
    setTextAm(story.storyText?.am || '');
    setErrorMsg('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const applyPreset = (preset) => {
    setTitleEn(preset.title.en);
    setTitleOm(preset.title.om);
    setTitleAm(preset.title.am);
    setNarratorName(preset.narratorName);
    setLocation(preset.location);
    setTextEn(preset.text.en);
    setTextOm(preset.text.om);
    setTextAm(preset.text.am);
    setAudioUrl(preset.audioUrl);
    setSourceInformation(preset.sourceInformation);
    setNarratorConsent(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!titleEn.trim() || !narratorName.trim() || !textEn.trim()) {
      setErrorMsg('Please provide Title (English), Narrator Name, and Story Text (English).');
      return;
    }
    if (!narratorConsent) {
      setErrorMsg('Per BR-08, narrator consent must be verified to archive oral history.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        title: { en: titleEn.trim(), om: titleOm.trim(), am: titleAm.trim() },
        narratorName: narratorName.trim(),
        narratorConsent: true,
        collectionLocation: location.trim(),
        language,
        audioUrl: audioUrl.trim(),
        videoUrl: videoUrl.trim(),
        sourceInformation: sourceInformation.trim(),
        accessLevel,
        storyText: { en: textEn.trim(), om: textOm.trim(), am: textAm.trim() },
      };

      if (editingStory) {
        await api.put(`/stories/${editingStory._id || editingStory.id}`, payload);
        setSuccessMsg('Oral history updated successfully!');
      } else {
        await api.post('/stories', payload);
        setSuccessMsg('New oral history archived and published live to /stories!');
      }

      fetchStories();
      setTimeout(() => {
        setModalOpen(false);
        setSuccessMsg('');
      }, 1500);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to save oral history record.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this oral history record?')) return;
    try {
      await api.delete(`/stories/${id}`);
      fetchStories();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting story.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Banner */}
      <div className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>
            <BookOpen size={16} /> Living Oral Archive & Folklore (FR-08)
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0' }}>
            Stories & Oral History Management
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Curate and manage verified elder memories, folkloric narratives, and oral transmissions. Total: <strong>{stories.length}</strong> archived stories.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href="/stories"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <ExternalLink size={14} /> Preview Public /stories Page
          </a>
          <button onClick={openAddModal} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <PlusCircle size={15} /> + Add New Oral History
          </button>
        </div>
      </div>

      {/* Stories List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading oral archive...
        </div>
      ) : stories.length === 0 ? (
        <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <BookOpen size={40} color="var(--gold-primary)" style={{ margin: '0 auto 1rem', opacity: 0.6 }} />
          <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.5rem' }}>No Oral Histories Found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
            Get started by adding your first oral story or testing with one-click presets.
          </p>
          <button onClick={openAddModal} className="btn btn-primary btn-sm">
            + Add First Story
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {stories.map((story) => {
            const title = story.title?.en || (typeof story.title === 'string' ? story.title : 'Oral History');
            const desc = story.storyText?.en || (typeof story.storyText === 'string' ? story.storyText : '');
            return (
              <div key={story._id || story.id} className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>
                      {story.collectionLocation || 'Ethiopia'}
                    </span>
                    <span className={`badge ${story.accessLevel === 'public' ? 'badge-emerald' : 'badge-gold'}`} style={{ fontSize: '0.72rem' }}>
                      {story.accessLevel || 'public'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem', lineHeight: 1.35 }}>
                    {title}
                  </h3>

                  <div style={{ fontSize: '0.82rem', color: 'var(--gold-primary)', fontWeight: 600, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <ShieldCheck size={14} /> Narrator: {story.narratorName}
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                    {desc}
                  </p>

                  <div style={{ display: 'flex', gap: '0.6rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    {story.audioUrl && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#34d399' }}>
                        <Volume2 size={13} /> Audio Preserved
                      </span>
                    )}
                    {story.videoUrl && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#60a5fa' }}>
                        <Video size={13} /> Video Available
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                  <button onClick={() => openEditModal(story)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}>
                    <Edit3 size={13} /> Edit
                  </button>
                  <button onClick={() => handleDelete(story._id || story.id)} className="btn btn-sm" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem', background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(5, 7, 12, 0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div className="card-glass" style={{ width: '100%', maxWidth: '820px', maxHeight: '92vh', overflowY: 'auto', padding: '2rem', background: '#0e121b', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={20} color="var(--gold-primary)" />
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  {editingStory ? 'Edit Oral History Record' : 'Archiving New Oral History (FR-08)'}
                </h3>
              </div>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Quick 1-Click Presets */}
            {!editingStory && (
              <div style={{ background: 'rgba(217, 119, 6, 0.08)', border: '1px solid rgba(217, 119, 6, 0.25)', borderRadius: 'var(--radius-sm)', padding: '0.85rem 1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-primary)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                  <Sparkles size={14} /> 1-Click Quick Presets for Instant Archive
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {STORY_PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.78rem', padding: '0.3rem 0.65rem' }}
                    >
                      📜 {p.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            {successMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid #34d399', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} /> {successMsg}
              </div>
            )}

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Trilingual Titles */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Title (English) <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="e.g. The Tale of Kaldi and the Dancing Goats"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Title (Afaan Oromoo)
                  </label>
                  <input
                    type="text"
                    value={titleOm}
                    onChange={(e) => setTitleOm(e.target.value)}
                    placeholder="Mata Duree Afaan Oromootiin"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Title (Amharic)
                  </label>
                  <input
                    type="text"
                    value={titleAm}
                    onChange={(e) => setTitleAm(e.target.value)}
                    placeholder="የርዕስ ስም በአማርኛ"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              {/* Narrator, Location, Access */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Narrator / Elder Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={narratorName}
                    onChange={(e) => setNarratorName(e.target.value)}
                    placeholder="e.g. Abbaa Gadaa Kuraa"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Collection Location / Zone
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bonga, Kaffa Zone"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Access Level
                  </label>
                  <select
                    value={accessLevel}
                    onChange={(e) => setAccessLevel(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  >
                    <option value="public">Public (Visible to All)</option>
                    <option value="restricted">Restricted (Archival Only)</option>
                  </select>
                </div>
              </div>

              {/* Media URLs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Audio Recording URL (MP3/WAV)
                  </label>
                  <input
                    type="url"
                    value={audioUrl}
                    onChange={(e) => setAudioUrl(e.target.value)}
                    placeholder="https://.../oral_recording.mp3"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Video URL (YouTube/Direct)
                  </label>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://.../video"
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              {/* Source Information */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Source & Institutional Citation
                </label>
                <input
                  type="text"
                  value={sourceInformation}
                  onChange={(e) => setSourceInformation(e.target.value)}
                  placeholder="e.g. Verified by Regional Heritage Council and elder audio recording."
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              {/* Trilingual Story Texts */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Story Text / Transcript (English) <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={textEn}
                  onChange={(e) => setTextEn(e.target.value)}
                  placeholder="Full English transcript of the oral history..."
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Story Transcript (Afaan Oromoo)
                  </label>
                  <textarea
                    rows={3}
                    value={textOm}
                    onChange={(e) => setTextOm(e.target.value)}
                    placeholder="Barreeffama seenaa afaanii Afaan Oromootiin..."
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                    Story Transcript (Amharic)
                  </label>
                  <textarea
                    rows={3}
                    value={textAm}
                    onChange={(e) => setTextAm(e.target.value)}
                    placeholder="የቃል ትውፊቱ ጽሑፍ በአማርኛ..."
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              {/* Narrator Consent Checkbox (BR-08) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.25)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                <input
                  type="checkbox"
                  id="consentCheckbox"
                  checked={narratorConsent}
                  onChange={(e) => setNarratorConsent(e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: '#34d399' }}
                />
                <label htmlFor="consentCheckbox" style={{ fontSize: '0.85rem', color: '#e5e7eb', cursor: 'pointer' }}>
                  <strong>BR-08 Consent Verified:</strong> The elder/narrator has explicitly provided informed consent for this cultural memory to be preserved and accessed publicly.
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary">
                  {submitting ? 'Archiving...' : editingStory ? 'Update Story' : 'Publish Story to /stories'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

