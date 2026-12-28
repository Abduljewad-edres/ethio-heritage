import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Users,
  FileText,
  AlertTriangle,
  Building2,
  CheckCircle2,
  XCircle,
  Eye,
  RefreshCw,
  Clock,
  Activity,
  UserCheck,
  UserX,
  FileCheck,
  PlusCircle,
  Trash2,
  Edit3,
  ExternalLink,
  Compass,
  Sparkles,
  MapPin,
  Layers,
  X,
  BookOpen,
  HelpCircle,
  Mail,
  Phone,
  Search,
  Archive,
  RotateCcw,
} from 'lucide-react';
import api, { resolveBackendUrl } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import AdminStoriesManager from './admin/AdminStoriesManager';
import AdminQuizzesManager from './admin/AdminQuizzesManager';
import AdminAboutManager from './admin/AdminAboutManager';
import AdminContactManager from './admin/AdminContactManager';
import BrandLogo from '../../components/common/BrandLogo';

export default function AdminDashboard() {
  const { user } = useAuth();

  const [activeSection, setActiveSection] = useState('overview'); // 'overview' | 'heritages' | 'contributions' | 'virtual_tours' | 'historians' | 'users' | 'reports' | 'audit'
  const [stats, setStats] = useState(null);
  const [heritageRecords, setHeritageRecords] = useState([]);
  const [heritageSearch, setHeritageSearch] = useState('');
  const [heritageStatusFilter, setHeritageStatusFilter] = useState('all');
  const [heritageBusyId, setHeritageBusyId] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [historianApps, setHistorianApps] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [reports, setReports] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [virtualTours, setVirtualTours] = useState([]);
  const [storiesCount, setStoriesCount] = useState(0);
  const [quizzesCount, setQuizzesCount] = useState(0);
  const [unreadContactCount, setUnreadContactCount] = useState(0);
  const [contactSubTab, setContactSubTab] = useState('inbox');
  const [regFilter, setRegFilter] = useState('pending');
  const [selectedRegUser, setSelectedRegUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Review modal state
  const [reviewingContribution, setReviewingContribution] = useState(null);
  const [reviewDecision, setReviewDecision] = useState('approved');
  const [reviewComments, setReviewComments] = useState('Verified against national historical archives.');
  const [submittingReview, setSubmittingReview] = useState(false);

  // 360° Virtual Tour Modal & Form state
  const [showTourModal, setShowTourModal] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [tourTitleEn, setTourTitleEn] = useState('');
  const [tourTitleOm, setTourTitleOm] = useState('');
  const [tourTitleAm, setTourTitleAm] = useState('');
  const [tourRegion, setTourRegion] = useState('Amhara');
  const [tourImageUrl, setTourImageUrl] = useState('');
  const [tourThumbnailUrl, setTourThumbnailUrl] = useState('');
  const [tourDescEn, setTourDescEn] = useState('');
  const [tourDescOm, setTourDescOm] = useState('');
  const [tourDescAm, setTourDescAm] = useState('');
  const [tourHotspots, setTourHotspots] = useState([]);
  const [tourIsActive, setTourIsActive] = useState(true);
  const [tourSubmitting, setTourSubmitting] = useState(false);
  const [tourSuccessMsg, setTourSuccessMsg] = useState('');
  const [tourErrorMsg, setTourErrorMsg] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, [activeSection]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, heritageRes, contribRes, histRes, usersRes, repRes, auditRes, toursRes, storiesRes, quizzesRes, contactRes] = await Promise.all([
        api.get('/admin/analytics/overview').catch(() => ({ data: { stats: {} } })),
        api.get('/heritage', { params: { limit: 100 } }).catch(() => ({ data: { records: [] } })),
        api.get('/contributions/admin').catch(() => ({ data: { contributions: [] } })),
        api.get('/historians/admin/applications').catch(() => ({ data: { applications: [] } })),
        api.get('/users/admin/users').catch(() => ({ data: { users: [] } })),
        api.get('/reports/admin').catch(() => ({ data: { reports: [] } })),
        api.get('/admin/analytics/audit-logs').catch(() => ({ data: { logs: [] } })),
        api.get('/virtual-tours?includeInactive=true').catch(() => ({ data: { virtualTours: [] } })),
        api.get('/stories?includeRestricted=true').catch(() => ({ data: { stories: [] } })),
        api.get('/quizzes').catch(() => ({ data: { quizzes: [] } })),
        api.get('/contact').catch(() => ({ data: { messages: [], unreadCount: 0 } })),
      ]);

      if (statsRes.data?.stats) setStats(statsRes.data.stats);
      if (heritageRes.data?.records) setHeritageRecords(heritageRes.data.records);
      if (contribRes.data?.contributions) setContributions(contribRes.data.contributions);
      if (histRes.data?.applications) setHistorianApps(histRes.data.applications);
      if (usersRes.data?.users) setUsersList(usersRes.data.users);
      if (repRes.data?.reports) setReports(repRes.data.reports);
      if (auditRes.data?.logs) setAuditLogs(auditRes.data.logs);
      if (toursRes.data?.virtualTours) setVirtualTours(toursRes.data.virtualTours);
      if (storiesRes.data?.stories) setStoriesCount(storiesRes.data.stories.length);
      if (quizzesRes.data?.quizzes) setQuizzesCount(quizzesRes.data.quizzes.length);
      if (contactRes.data?.unreadCount !== undefined) setUnreadContactCount(contactRes.data.unreadCount);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewingContribution) return;
    setSubmittingReview(true);
    try {
      const res = await api.post(`/contributions/${reviewingContribution._id}/reviews`, {
        decision: reviewDecision,
        comments: reviewComments,
        sourceAssessment: 'verified_primary',
      });
      setReviewingContribution(null);
      fetchAdminData();
      if (res.data?.message) {
        alert(res.data.message);
      }
    } catch (err) {
      console.error('[Review Submit Error]:', err);
      alert(err.response?.data?.message || err.message || 'Error submitting review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleHistorianDecision = async (appId, decision) => {
    try {
      await api.patch(`/historians/admin/applications/${appId}/review`, {
        decision,
        reviewNotes: decision === 'approved' ? 'Verified academic credentials.' : 'Incomplete documentation.',
      });
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error processing application.');
    }
  };

  const handleUserStatus = async (userId, newStatus) => {
    try {
      await api.patch(`/users/admin/users/${userId}/status`, { status: newStatus });
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating user status.');
    }
  };

  const handleUserRole = async (userId, newRole) => {
    try {
      await api.patch(`/users/admin/users/${userId}/role`, { role: newRole });
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating user role.');
    }
  };

  const handleResolveReport = async (reportId, status) => {
    try {
      await api.patch(`/reports/admin/${reportId}/resolve`, {
        reportStatus: status,
        resolutionNotes: 'Examined and rectified by administrative curator.',
      });
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error resolving report.');
    }
  };

  // 360° Virtual Tour Handlers
  const handleOpenAddTour = () => {
    setEditingTour(null);
    setTourTitleEn('');
    setTourTitleOm('');
    setTourTitleAm('');
    setTourRegion('Amhara');
    setTourImageUrl('');
    setTourThumbnailUrl('');
    setTourDescEn('');
    setTourDescOm('');
    setTourDescAm('');
    setTourHotspots([
      { x: 35, y: 52, title: 'Main Historic Portal', text: 'Ceremonial stone entrance with Aksumite masonry styling.' },
      { x: 68, y: 65, title: 'Inner Chamber & Relics', text: 'Sacred subterranean sanctuary preserved since antiquity.' },
    ]);
    setTourIsActive(true);
    setTourSuccessMsg('');
    setTourErrorMsg('');
    setShowTourModal(true);
  };

  const handleOpenEditTour = (tour) => {
    setEditingTour(tour);
    setTourTitleEn(tour.title?.en || (typeof tour.title === 'string' ? tour.title : ''));
    setTourTitleOm(tour.title?.om || '');
    setTourTitleAm(tour.title?.am || '');
    setTourRegion(tour.region || 'Amhara');
    setTourImageUrl(tour.imageUrl || tour.image || '');
    setTourThumbnailUrl(tour.thumbnailUrl || '');
    setTourDescEn(tour.description?.en || (typeof tour.description === 'string' ? tour.description : ''));
    setTourDescOm(tour.description?.om || '');
    setTourDescAm(tour.description?.am || '');
    setTourHotspots(tour.hotspots && tour.hotspots.length > 0 ? tour.hotspots : []);
    setTourIsActive(tour.isActive !== false);
    setTourSuccessMsg('');
    setTourErrorMsg('');
    setShowTourModal(true);
  };

  const handleApplyTourPreset = (type) => {
    if (type === 'sof_omar') {
      setTourTitleEn('Sof Omar Limestone Cave Sanctuaries, Bale');
      setTourTitleOm('Holqa Soof Umar, Baale');
      setTourTitleAm('የሶፍ ዑመር ዋሻዎች፣ ባሌ');
      setTourRegion('Oromia');
      setTourImageUrl('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=2000&auto=format&fit=crop&q=80');
      setTourThumbnailUrl('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80');
      setTourDescEn('One of the most extraordinary subterranean cave systems in Africa carved by the Weib River through limestone karst.');
      setTourHotspots([
        { x: 42, y: 48, title: 'Chamber of Columns', text: 'Immense natural limestone pillars supporting cathedral-like cavern ceilings.' },
        { x: 70, y: 62, title: 'Weib River Ford', text: 'Subterranean river flowing through 15 kilometers of limestone galleries.' },
      ]);
    } else if (type === 'tis_issat') {
      setTourTitleEn('Tis Issat – The Blue Nile Falls & Gorge');
      setTourTitleOm('Fincaa’aa Abbayyaa Tis Isat');
      setTourTitleAm('የጢስ እሳት ፏፏቴና አባይ ወንዝ');
      setTourRegion('Amhara');
      setTourImageUrl('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=2000&auto=format&fit=crop&q=80');
      setTourThumbnailUrl('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80');
      setTourDescEn('Known as "Smoke of Fire", dropping 42 meters over basalt precipices surrounded by lush rainforest.');
      setTourHotspots([
        { x: 50, y: 55, title: 'Main Cataract & Rainbow', text: 'Perpetual mist creating prismatic double rainbows across the gorge.' },
      ]);
    } else if (type === 'yeha') {
      setTourTitleEn('The Great Temple of the Sun at Yeha');
      setTourTitleOm('Bataskaana Durii Yehaa');
      setTourTitleAm('የይሐ ታላቁ የፀሐይ ቤተመቅደስ');
      setTourRegion('Tigray');
      setTourImageUrl('https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=2000&auto=format&fit=crop&q=80');
      setTourThumbnailUrl('https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800&auto=format&fit=crop&q=80');
      setTourDescEn('Oldest standing structure in Sub-Saharan Africa, built in the 7th century BCE without mortar using precision ashlar masonry.');
      setTourHotspots([
        { x: 38, y: 52, title: 'D’mt Dynasty Ashlar Wall', text: 'Meticulously dressed limestone blocks fitted without mortar over 2,700 years ago.' },
      ]);
    }
  };

  const handleAddHotspot = () => {
    setTourHotspots((prev) => [...prev, { x: 50, y: 50, title: '', text: '' }]);
  };

  const handleRemoveHotspot = (index) => {
    setTourHotspots((prev) => prev.filter((_, i) => i !== index));
  };

  const handleHotspotChange = (index, field, value) => {
    setTourHotspots((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSaveTour = async (e) => {
    e.preventDefault();
    setTourSubmitting(true);
    setTourErrorMsg('');
    setTourSuccessMsg('');

    try {
      const validHotspots = tourHotspots.filter((h) => h.title && h.title.trim() !== '');
      const payload = {
        title: { en: tourTitleEn.trim(), om: tourTitleOm.trim(), am: tourTitleAm.trim() },
        region: tourRegion,
        imageUrl: tourImageUrl.trim(),
        thumbnailUrl: tourThumbnailUrl.trim() || tourImageUrl.trim(),
        description: { en: tourDescEn.trim(), om: tourDescOm.trim(), am: tourDescAm.trim() },
        hotspots: validHotspots.map((h) => ({
          x: Number(h.x) || 50,
          y: Number(h.y) || 50,
          title: h.title.trim(),
          text: h.text.trim(),
        })),
        isActive: tourIsActive,
      };

      if (editingTour) {
        await api.put(`/virtual-tours/${editingTour._id || editingTour.id}`, payload);
        setTourSuccessMsg('360° Virtual Tour updated successfully and synced to public page!');
      } else {
        await api.post('/virtual-tours', payload);
        setTourSuccessMsg('360° Virtual Tour published successfully! It is now live on the public page.');
      }

      fetchAdminData();
      setTimeout(() => {
        setShowTourModal(false);
        setTourSuccessMsg('');
      }, 1600);
    } catch (err) {
      setTourErrorMsg(err.response?.data?.message || 'Error saving 360° virtual tour.');
    } finally {
      setTourSubmitting(false);
    }
  };

  const handleToggleTourStatus = async (tour) => {
    try {
      const newStatus = !tour.isActive;
      await api.put(`/virtual-tours/${tour._id || tour.id}`, { isActive: newStatus });
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating tour status.');
    }
  };

  const handleDeleteTour = async (tourId) => {
    if (!window.confirm('Are you sure you want to delete this 360° Virtual Tour from the public site?')) return;
    try {
      await api.delete(`/virtual-tours/${tourId}`);
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting virtual tour.');
    }
  };

  const handleDeleteHeritage = async (record) => {
    const title = record.title?.en || record.slug || 'this heritage record';
    if (
      !window.confirm(
        `Permanently delete "${title}"?\n\nThis will completely remove the heritage record from the archive and bookmarks. This action cannot be undone.`
      )
    ) {
      return;
    }
    const id = record._id || record.slug;
    setHeritageBusyId(id);
    try {
      await api.delete(`/heritage/${id}?permanent=true`);
      setHeritageRecords((prev) => prev.filter((item) => (item._id || item.slug) !== id));
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting heritage record.');
    } finally {
      setHeritageBusyId(null);
    }
  };

  const handleToggleHeritageArchive = async (record) => {
    const id = record._id || record.slug;
    const isArchived = record.publicationStatus === 'archived';
    setHeritageBusyId(id);
    try {
      if (isArchived) {
        await api.patch(`/heritage/${id}`, { publicationStatus: 'published' });
      } else {
        await api.delete(`/heritage/${id}?permanent=false`);
      }
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating heritage status.');
    } finally {
      setHeritageBusyId(null);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      {/* Admin Top Header */}
      <div className="card-glass" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
          <BrandLogo size={52} />
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '0.4rem' }}>
              System Administration & Archival Authority (SRS 11.5)
            </div>
            <h1 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
              Executive Administration Panel
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Auditor Account: <strong>{user?.fullName}</strong> ({user?.email})
            </p>
          </div>
        </div>

        <button onClick={fetchAdminData} className="btn btn-secondary btn-sm">
          <RefreshCw size={15} /> Refresh Dashboard Data
        </button>
      </div>

      {/* Admin Navigation Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem', marginBottom: '2rem' }}>
        {[
          { id: 'overview', label: 'Platform Analytics', icon: Activity },
          { id: 'registrations', label: 'Registrations', icon: UserCheck, count: usersList.filter((u) => u.accountStatus === 'pending').length },
          { id: 'contributions', label: 'Review Queue', icon: FileCheck, count: contributions.filter((c) => c.submissionStatus === 'pending').length },
          { id: 'heritages', label: 'Manage Heritages', icon: Layers, count: heritageRecords.length },
          { id: 'virtual_tours', label: '360° Tours', icon: Eye, count: virtualTours.length },
          { id: 'stories', label: 'Oral Stories', icon: BookOpen, count: storiesCount },
          { id: 'quizzes', label: 'Cultural Quizzes', icon: HelpCircle, count: quizzesCount },
          { id: 'about_us', label: 'About Us', icon: Compass },
          { id: 'contact_messages', label: 'Contact & Channels', icon: Mail, count: unreadContactCount },
          { id: 'historians', label: 'Historians', icon: Shield, count: historianApps.filter((a) => a.applicationStatus === 'pending').length },
          { id: 'users', label: 'User Directory', icon: Users, count: usersList.length },
          { id: 'reports', label: 'Reports', icon: AlertTriangle, count: reports.filter((r) => r.reportStatus === 'pending').length },
          { id: 'audit', label: 'Audit Logs', icon: Clock },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`btn btn-sm ${activeSection === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)' }}
          >
            <tab.icon size={15} />
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span
                style={{
                  background: activeSection === tab.id ? '#111827' : 'var(--red-terracotta)',
                  color: '#fff',
                  fontSize: '0.72rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  marginLeft: '0.25rem',
                }}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Section 1: Overview Analytics (FR-20) */}
      {activeSection === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Published Heritage</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-primary)', margin: '0.25rem 0' }}>
                {stats?.publishedRecords ?? 8}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>100% Curated</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Verified Historians</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#34d399', margin: '0.25rem 0' }}>
                {stats?.totalHistorians ?? 1}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Authorized Contributors</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Cultural Institutions</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#60a5fa', margin: '0.25rem 0' }}>
                {stats?.totalInstitutions ?? 1}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Museums & Archives</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>360° Virtual Tours</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#a78bfa', margin: '0.25rem 0' }}>
                {virtualTours.length}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>Live on Public Page</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Oral Histories</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#f59e0b', margin: '0.25rem 0' }}>
                {storiesCount}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>Living Archives</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Cultural Quizzes</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#38bdf8', margin: '0.25rem 0' }}>
                {quizzesCount}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>Active Trivia</span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Contact Inquiries</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: unreadContactCount > 0 ? '#ef4444' : '#34d399', margin: '0.25rem 0' }}>
                {unreadContactCount}
              </div>
              <span style={{ fontSize: '0.75rem', color: unreadContactCount > 0 ? '#ef4444' : 'var(--text-muted)' }}>
                {unreadContactCount > 0 ? 'Unread Dispatches' : 'Inbox Clean'}
              </span>
            </div>

            <div className="card-glass" style={{ padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Users</span>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', margin: '0.25rem 0' }}>
                {stats?.totalUsers ?? 4}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Registered Accounts</span>
            </div>
          </div>

          {/* Quick Action Shortcuts */}
          <div className="card-glass" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
              Curator Administrative Action Center
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <button
                onClick={() => setActiveSection('contributions')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <FileCheck size={20} color="var(--gold-primary)" />
                <div>
                  <div style={{ fontWeight: 600 }}>Review Contributions</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {contributions.filter((c) => c.submissionStatus === 'pending').length} pending items
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('virtual_tours')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Eye size={20} color="#a78bfa" />
                <div>
                  <div style={{ fontWeight: 600 }}>Manage 360° Tours</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {virtualTours.length} public VR sanctuaries
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('heritages')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Layers size={20} color="#fb7185" />
                <div>
                  <div style={{ fontWeight: 600 }}>Manage & Delete Heritages</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {heritageRecords.length} cataloged heritage sites
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('stories')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <BookOpen size={20} color="#f59e0b" />
                <div>
                  <div style={{ fontWeight: 600 }}>Oral Histories Archive</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {storiesCount} recorded stories & folklore
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('quizzes')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <HelpCircle size={20} color="#38bdf8" />
                <div>
                  <div style={{ fontWeight: 600 }}>Cultural Quizzes</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {quizzesCount} interactive quizzes
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('about_us')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Compass size={20} color="#34d399" />
                <div>
                  <div style={{ fontWeight: 600 }}>Edit "About Us" Page</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Vision, missions & pillars
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveSection('contact_messages');
                  setContactSubTab('inbox');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Mail size={20} color="#ec4899" />
                <div>
                  <div style={{ fontWeight: 600 }}>Contact Dispatches & Inbox</div>
                  <div style={{ fontSize: '0.75rem', color: unreadContactCount > 0 ? '#ef4444' : 'var(--text-muted)' }}>
                    {unreadContactCount} unread visitor inquiries
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveSection('contact_messages');
                  setContactSubTab('channels');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Phone size={20} color="var(--gold-primary)" />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--gold-primary)' }}>Edit Contact Page Info</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Update address, emails, phone & hours on /contact
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('registrations')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: usersList.filter((u) => u.accountStatus === 'pending').length > 0 ? '1px solid var(--border-gold)' : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <UserCheck size={20} color="#f59e0b" />
                <div>
                  <div style={{ fontWeight: 600 }}>Registration Approvals</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {usersList.filter((u) => u.accountStatus === 'pending').length} new account(s) waiting for approval
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('historians')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <Shield size={20} color="#34d399" />
                <div>
                  <div style={{ fontWeight: 600 }}>Historian Applications</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {historianApps.filter((a) => a.applicationStatus === 'pending').length} applications awaiting decision
                  </div>
                </div>
              </button>

              <button
                onClick={() => setActiveSection('reports')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'left',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                }}
              >
                <AlertTriangle size={20} color="#f87171" />
                <div>
                  <div style={{ fontWeight: 600 }}>User Complaints</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {reports.filter((r) => r.reportStatus === 'pending').length} unresolved inaccuracies
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section: New Account Registrations & Approvals (All Roles) */}
      {activeSection === 'registrations' && (() => {
        const pendingCount = usersList.filter((u) => u.accountStatus === 'pending').length;
        const filteredUsers =
          regFilter === 'all'
            ? usersList
            : usersList.filter((u) => u.accountStatus === regFilter);

        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <UserCheck size={20} color="var(--gold-primary)" />
                  Account Registration Approvals ({pendingCount} pending)
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Review full registrant details (Historians, Institutions, and Members). New accounts cannot access their dashboard until approved here.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {[
                  { id: 'pending', label: `Pending (${pendingCount})` },
                  { id: 'active', label: 'Approved' },
                  { id: 'rejected', label: 'Declined' },
                  { id: 'all', label: `All (${usersList.length})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setRegFilter(f.id)}
                    className={`btn btn-sm ${regFilter === f.id ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredUsers.length === 0 ? (
              <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>
                  {regFilter === 'pending'
                    ? 'No pending user, historian, or institution registrations.'
                    : 'No registrations match this filter.'}
                </p>
              </div>
            ) : (
              filteredUsers.map((u) => {
                const det = u.registrationDetails || {};
                const badgeClass =
                  u.accountStatus === 'active'
                    ? 'badge-green'
                    : u.accountStatus === 'pending'
                    ? 'badge-gold'
                    : 'badge-red';

                return (
                  <div
                    key={u._id}
                    className="card-glass"
                    style={{
                      padding: 'clamp(1.15rem, 3vw, 1.75rem)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                      border: u.accountStatus === 'pending' ? '1px solid var(--border-gold)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        <span className={`badge ${badgeClass}`}>
                          {(u.accountStatus || 'pending').toUpperCase()}
                        </span>
                        <span className="badge badge-gold" style={{ background: 'rgba(255,255,255,0.06)' }}>
                          {u.role === 'historian' ? '📜 Historian' : u.role === 'institution' ? '🏛️ Institution' : u.role === 'admin' ? '👑 Admin' : '👤 Member'}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          Lang: {(u.preferredLanguage || 'en').toUpperCase()}
                          {u.createdAt && ` • Registered ${new Date(u.createdAt).toLocaleDateString()}`}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '0.15rem' }}>
                        {u.fullName}
                      </h4>
                      <div style={{ fontSize: '0.84rem', color: 'var(--gold-primary)', marginBottom: '0.75rem' }}>
                        {u.email}
                      </div>

                      {/* Role-Specific Registration Details */}
                      <div style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0.85rem 1rem', fontSize: '0.83rem', color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {(det.phone || det.contactPhone || det.city || det.region) && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                            {(det.phone || det.contactPhone) && (
                              <span><strong style={{ color: 'var(--text-muted)' }}>Phone:</strong> {det.phone || det.contactPhone}</span>
                            )}
                            {(det.city || det.region || det.country) && (
                              <span><strong style={{ color: 'var(--text-muted)' }}>Location:</strong> {[det.city, det.region, det.country].filter(Boolean).join(', ')}</span>
                            )}
                          </div>
                        )}
                        {u.role === 'historian' && (
                          <>
                            {det.highestDegree && (
                              <div><strong style={{ color: 'var(--text-muted)' }}>Education / Degree:</strong> {det.highestDegree}{det.universityName ? ` — ${det.universityName}` : ''}{det.graduationYear ? ` (${det.graduationYear})` : ''}</div>
                            )}
                            <div><strong style={{ color: 'var(--text-muted)' }}>Specialization:</strong> {det.academicSpecialization || 'Not specified'}</div>
                            <div><strong style={{ color: 'var(--text-muted)' }}>Affiliation:</strong> {det.affiliationInstitution || 'Not specified'}</div>
                            <div><strong style={{ color: 'var(--text-muted)' }}>Experience:</strong> {det.yearsOfExperience || 0} year(s)</div>
                          </>
                        )}
                        {u.role === 'institution' && (
                          <>
                            <div><strong style={{ color: 'var(--text-muted)' }}>Institution Name:</strong> {det.institutionName || 'Not specified'}</div>
                            <div>
                              <strong style={{ color: 'var(--text-muted)' }}>Type:</strong> {(det.institutionType || 'cultural_center').replace(/_/g, ' ')}
                              {det.registrationNumber ? ` • License: ${det.registrationNumber}` : ''}
                            </div>
                            {det.representativeTitle && (
                              <div><strong style={{ color: 'var(--text-muted)' }}>Applicant Title:</strong> {det.representativeTitle}</div>
                            )}
                            {det.address && (
                              <div><strong style={{ color: 'var(--text-muted)' }}>Address:</strong> {det.address}</div>
                            )}
                            {det.website && (
                              <div><strong style={{ color: 'var(--text-muted)' }}>Website:</strong> {det.website}</div>
                            )}
                          </>
                        )}
                        {u.role === 'user' && (det.occupation || det.highestDegree || det.affiliationInstitution) && (
                          <>
                            {det.occupation && <div><strong style={{ color: 'var(--text-muted)' }}>Occupation:</strong> {det.occupation}</div>}
                            {det.highestDegree && <div><strong style={{ color: 'var(--text-muted)' }}>Education / Field:</strong> {det.highestDegree}</div>}
                            {det.affiliationInstitution && <div><strong style={{ color: 'var(--text-muted)' }}>Affiliation:</strong> {det.affiliationInstitution}</div>}
                          </>
                        )}
                        <div>
                          <strong style={{ color: 'var(--text-muted)' }}>Bio / Motivation:</strong>{' '}
                          {det.motivationStatement || u.bio || 'No statement provided.'}
                        </div>

                        {Array.isArray(u.supportingDocuments) && u.supportingDocuments.length > 0 && (
                          <div style={{ marginTop: '0.35rem', paddingTop: '0.45rem', borderTop: '1px solid var(--border-subtle)' }}>
                            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34d399', marginBottom: '0.35rem' }}>
                              Attached Education & Supporting Documents ({u.supportingDocuments.length}):
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                              {u.supportingDocuments.map((doc, dIdx) => (
                                <a
                                  key={dIdx}
                                  href={resolveBackendUrl(doc.fileUrl)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-secondary btn-sm"
                                  style={{ fontSize: '0.74rem', padding: '0.25rem 0.6rem' }}
                                >
                                  <FileText size={12} color="var(--gold-primary)" />
                                  <span>{doc.title || doc.fileName || `Document ${dIdx + 1}`}</span>
                                  <ExternalLink size={11} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.6rem', flexShrink: 0 }}>
                      <button
                        onClick={() => setSelectedRegUser(u)}
                        className="btn btn-secondary btn-sm"
                      >
                        <Eye size={15} /> View Full Details
                      </button>

                      {u.accountStatus === 'pending' && (
                        <>
                          <button
                            onClick={() => handleUserStatus(u._id, 'active')}
                            className="btn btn-primary btn-sm"
                          >
                            <UserCheck size={15} /> Approve & Unlock Dashboard
                          </button>
                          <button
                            onClick={() => handleUserStatus(u._id, 'rejected')}
                            className="btn btn-secondary btn-sm"
                            style={{ color: '#f87171', borderColor: 'rgba(248, 113, 113, 0.35)' }}
                          >
                            <UserX size={15} /> Decline
                          </button>
                        </>
                      )}

                      {u.accountStatus === 'active' && u.role !== 'admin' && (
                        <button
                          onClick={() => handleUserStatus(u._id, 'suspended')}
                          className="btn btn-secondary btn-sm"
                          style={{ color: '#f87171' }}
                        >
                          Suspend Account
                        </button>
                      )}

                      {(u.accountStatus === 'rejected' || u.accountStatus === 'suspended') && (
                        <button
                          onClick={() => handleUserStatus(u._id, 'active')}
                          className="btn btn-primary btn-sm"
                        >
                          <UserCheck size={15} /> Approve / Reactivate
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        );
      })()}

      {/* Section: Heritage Archive Management & Deletion */}
      {activeSection === 'heritages' && (() => {
        const q = heritageSearch.trim().toLowerCase();
        const filteredHeritages = heritageRecords.filter((rec) => {
          const status = rec.publicationStatus || 'published';
          if (heritageStatusFilter !== 'all' && status !== heritageStatusFilter) return false;
          if (!q) return true;
          return (
            rec.title?.en?.toLowerCase().includes(q) ||
            rec.title?.am?.toLowerCase().includes(q) ||
            rec.title?.om?.toLowerCase().includes(q) ||
            rec.location?.region?.toLowerCase().includes(q) ||
            rec.categoryId?.name?.en?.toLowerCase().includes(q) ||
            rec.slug?.toLowerCase().includes(q)
          );
        });

        const publishedCount = heritageRecords.filter((r) => (r.publicationStatus || 'published') === 'published').length;
        const archivedCount = heritageRecords.filter((r) => r.publicationStatus === 'archived').length;

        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={20} color="var(--gold-primary)" />
                  Heritage Archive Management ({heritageRecords.length})
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Inspect, archive, restore, or permanently delete any published or archived heritage record from the portal.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {[
                  { id: 'all', label: `All (${heritageRecords.length})` },
                  { id: 'published', label: `Published (${publishedCount})` },
                  { id: 'archived', label: `Archived (${archivedCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setHeritageStatusFilter(f.id)}
                    className={`btn btn-sm ${heritageStatusFilter === f.id ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ position: 'relative', maxWidth: '460px', width: '100%' }}>
              <Search
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              />
              <input
                type="text"
                className="form-input"
                placeholder="Search by heritage title, region, category, or slug..."
                value={heritageSearch}
                onChange={(e) => setHeritageSearch(e.target.value)}
                style={{ paddingLeft: '2.45rem', width: '100%' }}
              />
            </div>

            {filteredHeritages.length === 0 ? (
              <div className="card-glass" style={{ padding: '3.5rem 2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No heritage records match your current filter.
              </div>
            ) : (
              <div className="grid-auto-cards">
                {filteredHeritages.map((record) => {
                  const id = record._id || record.slug;
                  const status = record.publicationStatus || 'published';
                  const isArchived = status === 'archived';
                  const isBusy = heritageBusyId === id;
                  const thumb = resolveBackendUrl(record.thumbnailUrl || record.images?.[0]);

                  return (
                    <div
                      key={id}
                      className="card-glass"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        borderColor: isArchived ? 'rgba(245, 158, 11, 0.35)' : undefined,
                      }}
                    >
                      <div style={{ height: '165px', position: 'relative', background: '#111827', overflow: 'hidden' }}>
                        {thumb ? (
                          <img
                            src={thumb}
                            alt={record.title?.en || 'Heritage'}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: isArchived ? 0.55 : 0.92 }}
                          />
                        ) : (
                          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                            <Layers size={32} />
                          </div>
                        )}
                        <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.4rem' }}>
                          <span
                            className={`badge ${
                              status === 'published'
                                ? 'badge-emerald'
                                : status === 'archived'
                                ? 'badge-gold'
                                : 'badge-crimson'
                            }`}
                            style={{ textTransform: 'capitalize', backdropFilter: 'blur(6px)' }}
                          >
                            {status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                        <h4 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#fff', lineHeight: 1.35 }}>
                          {record.title?.en || 'Untitled Heritage'}
                        </h4>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {record.location?.region && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                              <MapPin size={13} color="var(--gold-primary)" /> {record.location.region}
                            </span>
                          )}
                          {(record.categoryId?.name?.en || record.recordType) && (
                            <span>• {record.categoryId?.name?.en || record.recordType.replace('_', ' ')}</span>
                          )}
                        </div>

                        {record.summary?.en && (
                          <p
                            style={{
                              fontSize: '0.82rem',
                              color: 'var(--text-secondary)',
                              lineHeight: 1.45,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              margin: 0,
                            }}
                          >
                            {record.summary.en}
                          </p>
                        )}

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                          <Link
                            to={`/heritage/${record.slug || record._id}`}
                            className="btn btn-secondary btn-sm"
                            style={{ flex: '1 1 auto', justifyContent: 'center' }}
                          >
                            <ExternalLink size={14} /> View
                          </Link>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleToggleHeritageArchive(record)}
                            className="btn btn-secondary btn-sm"
                            style={{ flex: '1 1 auto', justifyContent: 'center' }}
                            title={isArchived ? 'Restore to Public Archive' : 'Hide from Public (Archive)'}
                          >
                            {isArchived ? <RotateCcw size={14} /> : <Archive size={14} />}
                            {isArchived ? 'Restore' : 'Archive'}
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDeleteHeritage(record)}
                            className="btn btn-secondary btn-sm"
                            style={{
                              flex: '1 1 100%',
                              justifyContent: 'center',
                              color: '#f87171',
                              borderColor: 'rgba(248, 113, 113, 0.35)',
                              background: 'rgba(239, 68, 68, 0.08)',
                            }}
                          >
                            <Trash2 size={14} /> {isBusy ? 'Processing...' : 'Delete Permanently'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}

      {/* Section 2: Contributions Review Queue (BR-05) */}
      {activeSection === 'contributions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
              Pending Archival Review Queue ({contributions.filter((c) => c.submissionStatus === 'pending').length})
            </h3>
          </div>

          {contributions.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No historical submissions pending review.</p>
            </div>
          ) : (
            contributions.map((c) => {
              const payload = c.submittedContent || {};
              const title = payload.title?.en || 'Untitled Heritage Record';

              return (
                <div key={c._id} className="card-glass" style={{ padding: 'clamp(1.15rem, 3vw, 1.75rem)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1.25rem' }}>
                  <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                      <span className={`badge ${c.submissionStatus === 'approved' ? 'badge-green' : 'badge-gold'}`}>
                        {c.submissionStatus.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Contributor: {c.contributorId?.fullName} ({c.contributorId?.email})
                      </span>
                    </div>

                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                      {title}
                    </h4>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                      {payload.summary?.en || 'No summary provided.'}
                    </p>

                    {payload.location?.city && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)' }}>
                        Location: {payload.location.city} • Lat: {payload.location.latitude}, Lon: {payload.location.longitude}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                      onClick={() => {
                        setReviewingContribution(c);
                        setReviewDecision('approved');
                      }}
                      className="btn btn-primary btn-sm"
                    >
                      <CheckCircle2 size={16} /> Review & Publish
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Section 3: 360° Virtual Reality Tours Management (FR-12) */}
      {activeSection === 'virtual_tours' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Eye size={22} color="var(--gold-primary)" />
                360° Virtual Reality Tours Management ({virtualTours.length})
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Publish and manage interactive 360° panoramic virtual tours displayed to visitors on the public <strong>/virtual-tours</strong> page.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={handleOpenAddTour} className="btn btn-primary btn-sm">
                <PlusCircle size={15} /> Add New 360° Virtual Tour
              </button>
              <Link to="/virtual-tours" target="_blank" className="btn btn-secondary btn-sm">
                <Compass size={15} /> View Public 360° Page <ExternalLink size={12} />
              </Link>
            </div>
          </div>

          {virtualTours.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <Eye size={44} color="var(--gold-primary)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>
                No 360° Virtual Tours Found
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Create your first 360° equirectangular tour to appear live on the public page.
              </p>
              <button onClick={handleOpenAddTour} className="btn btn-primary btn-sm">
                <PlusCircle size={15} /> Create First 360° Tour
              </button>
            </div>
          ) : (
            <div className="grid-auto-fit-cards">
              {virtualTours.map((tour) => {
                const tourId = tour._id || tour.id;
                const title = typeof tour.title === 'object' ? tour.title.en : tour.title;
                const titleAm = typeof tour.title === 'object' ? tour.title.am : '';
                const image = tour.imageUrl || tour.image || tour.thumbnailUrl;
                const hotspotsCount = tour.hotspots?.length || 0;
                const isActive = tour.isActive !== false;

                return (
                  <div
                    key={tourId}
                    className="card-glass"
                    style={{
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      border: isActive ? '1px solid var(--border-gold)' : '1px solid var(--border-subtle)',
                      opacity: isActive ? 1 : 0.75,
                    }}
                  >
                    <div style={{ position: 'relative', height: '170px', overflow: 'hidden', background: '#0a0d14' }}>
                      <img
                        src={image}
                        alt={title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13, 15, 20, 0.9) 0%, transparent 60%)' }} />

                      <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 2 }}>
                        <span className={`badge ${isActive ? 'badge-green' : 'badge-gold'}`}>
                          {isActive ? '● Live on Public Page' : '○ Hidden / Draft'}
                        </span>
                      </div>

                      <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 2 }}>
                        <span className="badge badge-gold" style={{ backdropFilter: 'blur(6px)', background: 'rgba(20, 24, 34, 0.85)' }}>
                          <MapPin size={11} /> {tour.region || 'Ethiopia'}
                        </span>
                      </div>

                      <div style={{ position: 'absolute', bottom: '10px', left: '12px', zIndex: 2 }}>
                        <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 600, background: 'rgba(0,0,0,0.6)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                          {hotspotsCount} Hotspot{hotspotsCount === 1 ? '' : 's'}
                        </span>
                      </div>
                    </div>

                    <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem', lineHeight: 1.35 }}>
                        {title}
                      </h4>
                      {titleAm && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', marginBottom: '0.5rem' }}>
                          {titleAm}
                        </div>
                      )}
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.25rem', flex: 1 }}>
                        {typeof tour.description === 'object' ? tour.description.en : tour.description}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            onClick={() => handleOpenEditTour(tour)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
                          >
                            <Edit3 size={13} /> Edit
                          </button>
                          <button
                            onClick={() => handleToggleTourStatus(tour)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
                          >
                            {isActive ? 'Hide' : 'Publish'}
                          </button>
                        </div>

                        <button
                          onClick={() => handleDeleteTour(tourId)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#f87171',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.78rem',
                            padding: '0.35rem',
                          }}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Section 4: Historian Applications Review (BR-02) */}
      {activeSection === 'historians' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
              Historian Verification Applications ({historianApps.length})
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {historianApps.filter((a) => a.applicationStatus === 'pending').length} awaiting decision
            </span>
          </div>

          {historianApps.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No pending historian verification requests.</p>
            </div>
          ) : (
            historianApps.map((app) => {
              const appDocs =
                (Array.isArray(app.supportingDocuments) && app.supportingDocuments.length > 0
                  ? app.supportingDocuments
                  : app.userId?.supportingDocuments) || [];
              const det = app.userId?.registrationDetails || {};

              return (
              <div key={app._id} className="card-glass" style={{ padding: 'clamp(1.15rem, 3vw, 1.75rem)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1.25rem' }}>
                <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <span className={`badge ${app.applicationStatus === 'approved' ? 'badge-green' : app.applicationStatus === 'rejected' ? 'badge-red' : 'badge-gold'}`}>
                      {(app.applicationStatus || 'pending').toUpperCase()}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Specialization: {app.academicSpecialization || app.areasOfExpertise?.[0] || 'Historical & Cultural Studies'}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>
                    {app.userId?.fullName || 'Academic Applicant'}
                  </h4>
                  {(app.userId?.email || app.phone || det.phone) && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                      {app.userId?.email}
                      {(app.phone || det.phone) ? ` • ${app.phone || det.phone}` : ''}
                      {(app.location || det.city) ? ` • ${app.location || [det.city, det.region].filter(Boolean).join(', ')}` : ''}
                    </div>
                  )}
                  {(app.highestDegree || det.highestDegree || app.universityName || det.universityName) && (
                    <div style={{ fontSize: '0.83rem', color: '#34d399', marginBottom: '0.25rem', fontWeight: 600 }}>
                      🎓 {app.highestDegree || det.highestDegree || 'Degree'}
                      {(app.universityName || det.universityName) ? ` — ${app.universityName || det.universityName}` : ''}
                      {(app.graduationYear || det.graduationYear) ? ` (${app.graduationYear || det.graduationYear})` : ''}
                    </div>
                  )}
                  <div style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', marginBottom: '0.65rem' }}>
                    {app.affiliationInstitution || app.qualifications || 'Independent Scholar'} ({app.yearsOfExperience || 1} years experience)
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.65rem' }}>
                    {app.motivationStatement || app.professionalBiography || 'Application submitted for archival and verification credentials review.'}
                  </p>

                  {appDocs.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.4rem' }}>
                      {appDocs.map((doc, dIdx) => (
                        <a
                          key={dIdx}
                          href={resolveBackendUrl(doc.fileUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          style={{ fontSize: '0.75rem', padding: '0.28rem 0.65rem' }}
                        >
                          <FileText size={13} color="var(--gold-primary)" />
                          <span>{doc.title || doc.fileName || `Document ${dIdx + 1}`}</span>
                          <ExternalLink size={11} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {app.applicationStatus === 'pending' ? (
                    <>
                      <button
                        onClick={() => handleHistorianDecision(app._id, 'approved')}
                        className="btn btn-primary btn-sm"
                      >
                        <UserCheck size={16} /> Approve Credentials
                      </button>
                      <button
                        onClick={() => handleHistorianDecision(app._id, 'rejected')}
                        className="btn btn-secondary btn-sm"
                      >
                        <UserX size={16} /> Decline
                      </button>
                    </>
                  ) : (
                    <span style={{ fontSize: '0.82rem', color: app.applicationStatus === 'approved' ? '#34d399' : '#f87171' }}>
                      {app.applicationStatus === 'approved' ? '✓ Verified Historian' : '✕ Application Declined'}
                    </span>
                  )}
                </div>
              </div>
              );
            })
          )}
        </div>
      )}

      {/* Section 5: User Management Directory (FR-01) */}
      {activeSection === 'users' && (
        <div className="card-glass" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem' }}>
            Registered Users Directory ({usersList.length})
          </h3>

          <table style={{ width: '100%', minWidth: '620px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 0.5rem' }}>User</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Email</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Role</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: 600, color: '#fff' }}>{u.fullName}</td>
                  <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{u.email}</td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <select
                      value={u.role}
                      onChange={(e) => handleUserRole(u._id, e.target.value)}
                      style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-deep)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--gold-primary)',
                        fontSize: '0.8rem',
                      }}
                    >
                      <option value="user">User</option>
                      <option value="historian">Historian</option>
                      <option value="institution">Institution</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <span className={`badge ${u.accountStatus === 'active' ? 'badge-green' : u.accountStatus === 'pending' ? 'badge-gold' : 'badge-red'}`}>
                      {u.accountStatus}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => setSelectedRegUser(u)}
                        style={{ color: 'var(--gold-primary)', fontSize: '0.78rem', textDecoration: 'underline' }}
                      >
                        Details
                      </button>
                      {u.accountStatus === 'pending' ? (
                        <>
                          <button
                            onClick={() => handleUserStatus(u._id, 'active')}
                            style={{ color: '#34d399', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'underline' }}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUserStatus(u._id, 'rejected')}
                            style={{ color: '#f87171', fontSize: '0.78rem', textDecoration: 'underline' }}
                          >
                            Decline
                          </button>
                        </>
                      ) : u.accountStatus === 'active' ? (
                        <button
                          onClick={() => handleUserStatus(u._id, 'suspended')}
                          style={{ color: '#f87171', fontSize: '0.78rem', textDecoration: 'underline' }}
                        >
                          Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUserStatus(u._id, 'active')}
                          style={{ color: '#34d399', fontSize: '0.78rem', textDecoration: 'underline' }}
                        >
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Section 6: User Reports & Inaccuracies (FR-18) */}
      {activeSection === 'reports' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
            Inaccuracy Complaints & Content Flags ({reports.length})
          </h3>

          {reports.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No pending content inaccuracy reports.</p>
            </div>
          ) : (
            reports.map((r) => (
              <div key={r._id} className="card-glass" style={{ padding: 'clamp(1.15rem, 3vw, 1.5rem)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
                <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <span className={`badge ${r.reportStatus === 'resolved' ? 'badge-green' : 'badge-red'}`}>
                      {r.reportStatus.toUpperCase()}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>
                      Category: {r.reasonCategory}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginBottom: '0.35rem' }}>
                    {r.heritageRecordId?.title?.en || 'Heritage Content Item'}
                  </h4>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {r.description}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    onClick={() => handleResolveReport(r._id, 'resolved')}
                    className="btn btn-primary btn-sm"
                  >
                    Resolve Report
                  </button>
                  <button
                    onClick={() => handleResolveReport(r._id, 'dismissed')}
                    className="btn btn-secondary btn-sm"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Section 7: Immutable Audit Logs (FR-21) */}
      {activeSection === 'audit' && (
        <div className="card-glass" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem' }}>
            System Activity & Archival Audit Trail (FR-21)
          </h3>

          <table style={{ width: '100%', minWidth: '580px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.65rem 0.5rem' }}>Action</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>Collection</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>Actor</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.65rem 0.5rem', fontWeight: 600, color: 'var(--gold-primary)' }}>
                    {log.action}
                  </td>
                  <td style={{ padding: '0.65rem 0.5rem', color: '#fff' }}>{log.targetCollection}</td>
                  <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-muted)' }}>
                    {log.actorId?.fullName || 'System Admin'}
                  </td>
                  <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-sub)' }}>
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Discovery Tool: Stories & Oral History */}
      {activeSection === 'stories' && <AdminStoriesManager />}

      {/* Discovery Tool: Cultural Quizzes */}
      {activeSection === 'quizzes' && <AdminQuizzesManager />}

      {/* Discovery Tool: About Us Page Configuration */}
      {activeSection === 'about_us' && <AdminAboutManager />}

      {/* Discovery Tool: Contact Messages & Channels */}
      {activeSection === 'contact_messages' && <AdminContactManager initialTab={contactSubTab} />}

      {/* Review Submission Modal (BR-05) */}
      {reviewingContribution && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3000,
            padding: '1rem',
          }}
        >
          <div className="card-glass" style={{ width: '100%', maxWidth: '580px', padding: '2rem', background: 'var(--bg-surface)' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
              Examine & Peer Review Contribution
            </h3>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '1rem', marginBottom: '1.25rem', display: 'flex', gap: '1rem' }}>
              {reviewingContribution.submittedContent?.thumbnailUrl && (
                <img
                  src={reviewingContribution.submittedContent.thumbnailUrl}
                  alt="Thumbnail"
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)' }}
                />
              )}
              <div style={{ flex: 1, fontSize: '0.82rem' }}>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: '0.2rem' }}>
                  {reviewingContribution.submittedContent?.title?.en}
                </div>
                {reviewingContribution.submittedContent?.title?.am && (
                  <div style={{ color: 'var(--gold-primary)', marginBottom: '0.25rem' }}>
                    {reviewingContribution.submittedContent.title.am}
                  </div>
                )}
                <div style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  {reviewingContribution.submittedContent?.location?.city || reviewingContribution.submittedContent?.location?.woreda || 'Ethiopia'}
                  {reviewingContribution.submittedContent?.location?.elevation && ` • ${reviewingContribution.submittedContent.location.elevation}`}
                </div>
                {reviewingContribution.submittedContent?.galleryPhotos && reviewingContribution.submittedContent.galleryPhotos.length > 0 && (
                  <div style={{ color: '#34d399', fontWeight: 600, marginTop: '0.25rem' }}>
                    ✓ {reviewingContribution.submittedContent.galleryPhotos.length} Archival Gallery Photos Attached
                  </div>
                )}
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Review Decision (BR-05)
                </label>
                <select
                  value={reviewDecision}
                  onChange={(e) => setReviewDecision(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                >
                  <option value="approved">Approve & Publish Immediately</option>
                  <option value="changes_requested">Request Corrections / Citations</option>
                  <option value="rejected">Reject Submission</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Curator Comments & Feedback
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setReviewingContribution(null)} className="btn btn-secondary btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={submittingReview} className="btn btn-primary btn-sm">
                  {submittingReview ? 'Processing...' : 'Confirm Decision'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 360° Virtual Tour Add / Edit Modal */}
      {showTourModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.86)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3500,
            padding: '1.5rem',
            overflowY: 'auto',
          }}
          onClick={() => setShowTourModal(false)}
        >
          <div
            className="card-glass responsive-card-pad"
            style={{
              width: '100%',
              maxWidth: '780px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-gold)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
              <div>
                <div className="badge badge-gold" style={{ marginBottom: '0.35rem' }}>
                  <Eye size={12} /> Public Virtual Reality Tour Creator (FR-12)
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>
                  {editingTour ? 'Edit 360° Virtual Tour' : 'Add New 360° Virtual Tour'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowTourModal(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.4rem' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick 1-Click Presets */}
            {!editingTour && (
              <div style={{ background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '0.5rem' }}>
                  <Sparkles size={14} /> Quick Setup Presets (1-Click Fill):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => handleApplyTourPreset('sof_omar')}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                  >
                    Sof Omar Caves (Oromia)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyTourPreset('tis_issat')}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                  >
                    Tis Issat Falls (Amhara)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyTourPreset('yeha')}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                  >
                    Yeha Sun Temple (Tigray)
                  </button>
                </div>
              </div>
            )}

            {tourSuccessMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(4, 120, 87, 0.15)', border: '1px solid #047857', color: '#34d399', padding: '0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
                <CheckCircle2 size={18} /> {tourSuccessMsg}
              </div>
            )}

            {tourErrorMsg && (
              <div style={{ color: '#f87171', background: 'rgba(185, 28, 28, 0.15)', border: '1px solid #ef4444', padding: '0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
                {tourErrorMsg}
              </div>
            )}

            <form onSubmit={handleSaveTour} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {/* Trilingual Titles */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Tour Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Debre Damo Clifftop Monastery"
                    value={tourTitleEn}
                    onChange={(e) => setTourTitleEn(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Tour Title (Afaan Oromoo)
                  </label>
                  <input
                    type="text"
                    placeholder="Maqaa Afaan Oromootiin"
                    value={tourTitleOm}
                    onChange={(e) => setTourTitleOm(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Tour Title (Amharic)
                  </label>
                  <input
                    type="text"
                    placeholder="የቨርቹዋል ጉብኝቱ ስም በአማርኛ"
                    value={tourTitleAm}
                    onChange={(e) => setTourTitleAm(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                  />
                </div>
              </div>

              {/* Region */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Regional State *
                </label>
                <select
                  value={tourRegion}
                  onChange={(e) => setTourRegion(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                >
                  <option value="Amhara">Amhara Region</option>
                  <option value="Oromia">Oromia Region</option>
                  <option value="Tigray">Tigray Region</option>
                  <option value="Harari">Harari Region</option>
                  <option value="Addis Ababa">Addis Ababa</option>
                  <option value="Sidama">Sidama Region</option>
                  <option value="Afar">Afar Region</option>
                  <option value="Somali">Somali Region</option>
                  <option value="South Ethiopia">South Ethiopia / Konso</option>
                  <option value="Benishangul-Gumuz">Benishangul-Gumuz</option>
                  <option value="Gambela">Gambela Region</option>
                </select>
              </div>

              {/* 360 Panorama Image URL */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  360° Equirectangular Panorama Image URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/... or 360 panorama CDN URL"
                  value={tourImageUrl}
                  onChange={(e) => setTourImageUrl(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                  A high-resolution 2:1 ratio equirectangular panorama image that visitors can pan around 360 degrees.
                </span>

                {tourImageUrl && (
                  <div style={{ marginTop: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={tourImageUrl}
                      alt="360 Preview"
                      onError={(e) => (e.target.style.display = 'none')}
                      style={{ width: '120px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)' }}
                    />
                    <span style={{ fontSize: '0.78rem', color: '#34d399' }}>✓ Live panorama source verified</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Historical Description & Architectural Context (English)
                </label>
                <textarea
                  rows={2}
                  value={tourDescEn}
                  onChange={(e) => setTourDescEn(e.target.value)}
                  placeholder="Describe the historical background, construction period, and features visible in the 360 sphere..."
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              {/* Interactive Hotspots Manager */}
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div>
                    <h5 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Layers size={15} /> Interactive 360° Hotspots ({tourHotspots.length})
                    </h5>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Place interactive clickable information points on the 360° sphere.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddHotspot}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                  >
                    <PlusCircle size={13} /> Add Hotspot
                  </button>
                </div>

                {tourHotspots.length === 0 ? (
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-sub)', fontStyle: 'italic' }}>
                    No hotspots added yet. Click "+ Add Hotspot" to annotate features in the 360 view.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {tourHotspots.map((h, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: 'var(--bg-deep)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.75rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#fff' }}>
                            Hotspot #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveHotspot(idx)}
                            style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>

                        <div className="grid-hotspot">
                          <div>
                            <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>X (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={h.x}
                              onChange={(e) => handleHotspotChange(idx, 'x', e.target.value)}
                              style={{ width: '100%', padding: '0.4rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.8rem' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Y (%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={h.y}
                              onChange={(e) => handleHotspotChange(idx, 'y', e.target.value)}
                              style={{ width: '100%', padding: '0.4rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.8rem' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Hotspot Title</label>
                            <input
                              type="text"
                              placeholder="e.g. Ancient Rock Inscription"
                              value={h.title}
                              onChange={(e) => handleHotspotChange(idx, 'title', e.target.value)}
                              style={{ width: '100%', padding: '0.4rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.8rem' }}
                            />
                          </div>
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Historical Explanation Text</label>
                          <input
                            type="text"
                            placeholder="Explanation shown when visitors click the hotspot..."
                            value={h.text}
                            onChange={(e) => handleHotspotChange(idx, 'text', e.target.value)}
                            style={{ width: '100%', padding: '0.4rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.8rem' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active / Public Checkbox */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <input
                  type="checkbox"
                  id="tourIsActiveCheckbox"
                  checked={tourIsActive}
                  onChange={(e) => setTourIsActive(e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
                />
                <label htmlFor="tourIsActiveCheckbox" style={{ fontSize: '0.88rem', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>
                  Publish immediately and display on the public 360° Virtual Tours page (/virtual-tours)
                </label>
              </div>

              {/* Form Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setShowTourModal(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={tourSubmitting}
                  className="btn btn-primary btn-sm"
                  style={{ padding: '0.55rem 1.4rem' }}
                >
                  <Eye size={15} />
                  <span>
                    {tourSubmitting
                      ? 'Publishing Tour...'
                      : editingTour
                      ? 'Save Changes'
                      : 'Publish 360° Virtual Tour'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Registrant Details Inspection & Approval Modal */}
      {selectedRegUser && (() => {
        const det = selectedRegUser.registrationDetails || {};
        return (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 3600,
              padding: '1rem',
              overflowY: 'auto',
            }}
            onClick={() => setSelectedRegUser(null)}
          >
            <div
              className="card-glass responsive-card-pad"
              style={{
                width: '100%',
                maxWidth: '620px',
                maxHeight: '90vh',
                overflowY: 'auto',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-lg)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.85rem' }}>
                <div>
                  <div className="badge badge-gold" style={{ marginBottom: '0.35rem' }}>
                    Registration Verification Details
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
                    {selectedRegUser.fullName}
                  </h3>
                </div>
                <button onClick={() => setSelectedRegUser(null)} style={{ color: 'var(--text-muted)' }}>
                  <X size={20} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Email Address</span>
                  <strong style={{ color: 'var(--gold-primary)' }}>{selectedRegUser.email}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Account Type / Role</span>
                  <strong style={{ color: '#fff', textTransform: 'capitalize' }}>{selectedRegUser.role}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Current Status</span>
                  <span className={`badge ${selectedRegUser.accountStatus === 'active' ? 'badge-green' : selectedRegUser.accountStatus === 'pending' ? 'badge-gold' : 'badge-red'}`}>
                    {selectedRegUser.accountStatus}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Preferred Language</span>
                  <strong style={{ color: '#fff', textTransform: 'uppercase' }}>{selectedRegUser.preferredLanguage || 'en'}</strong>
                </div>

                {(det.phone || det.contactPhone) && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Phone Number</span>
                    <strong style={{ color: '#fff' }}>{det.phone || det.contactPhone}</strong>
                  </div>
                )}

                {(det.city || det.region || det.country) && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Location</span>
                    <strong style={{ color: '#fff' }}>{[det.city, det.region, det.country].filter(Boolean).join(', ')}</strong>
                  </div>
                )}

                {selectedRegUser.role === 'historian' && (
                  <>
                    <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Highest Educational Qualification</div>
                      <div style={{ color: '#34d399', fontWeight: 600 }}>
                        {det.highestDegree || 'Not specified'}
                        {det.universityName ? ` — ${det.universityName}` : ''}
                        {det.graduationYear ? ` (${det.graduationYear})` : ''}
                      </div>
                    </div>
                    <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Academic Specialization</div>
                      <div style={{ color: '#fff', fontWeight: 600 }}>{det.academicSpecialization || 'Not specified'}</div>
                    </div>
                    <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Institutional Affiliation & Experience</div>
                      <div style={{ color: '#fff', fontWeight: 600 }}>{det.affiliationInstitution || 'Independent Scholar'} ({det.yearsOfExperience || 0} years)</div>
                    </div>
                    {det.publicationsOrLinks && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Publications / Research Links</div>
                        <div style={{ color: 'var(--gold-primary)', fontWeight: 600, wordBreak: 'break-word' }}>{det.publicationsOrLinks}</div>
                      </div>
                    )}
                  </>
                )}

                {selectedRegUser.role === 'institution' && (
                  <>
                    <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Institution Name</div>
                      <div style={{ color: '#fff', fontWeight: 600 }}>{det.institutionName || 'Not specified'}</div>
                    </div>
                    <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Type, License & Established</div>
                      <div style={{ color: '#fff', fontWeight: 600, textTransform: 'capitalize' }}>
                        {(det.institutionType || 'cultural_center').replace(/_/g, ' ')}
                        {det.registrationNumber ? ` • License: ${det.registrationNumber}` : ''}
                        {det.yearEstablished ? ` • Est. ${det.yearEstablished}` : ''}
                      </div>
                    </div>
                    {det.representativeTitle && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Representative Position / Title</div>
                        <div style={{ color: '#fff', fontWeight: 600 }}>{det.representativeTitle}</div>
                      </div>
                    )}
                    {(det.address || det.region) && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Address & Region</div>
                        <div style={{ color: '#fff', fontWeight: 600 }}>{[det.address, det.region].filter(Boolean).join(', ')}</div>
                      </div>
                    )}
                    {det.website && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Website</div>
                        <div style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>{det.website}</div>
                      </div>
                    )}
                  </>
                )}

                {selectedRegUser.role === 'user' && (det.occupation || det.highestDegree || det.affiliationInstitution) && (
                  <>
                    {det.occupation && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Occupation / Role</div>
                        <div style={{ color: '#fff', fontWeight: 600 }}>{det.occupation}</div>
                      </div>
                    )}
                    {(det.highestDegree || det.affiliationInstitution) && (
                      <div style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Education & Affiliation</div>
                        <div style={{ color: '#fff', fontWeight: 600 }}>
                          {[det.highestDegree, det.affiliationInstitution].filter(Boolean).join(' — ')}
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div style={{ padding: '0.75rem 0.85rem', background: 'var(--bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Bio / Motivation Statement</div>
                  <div style={{ color: '#e5e7eb', lineHeight: 1.5 }}>
                    {det.motivationStatement || selectedRegUser.bio || 'No statement provided.'}
                  </div>
                </div>

                {/* Education & Supporting Documents Panel */}
                <div style={{ padding: '0.85rem', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <FileText size={14} /> Education & Supporting Documents ({selectedRegUser.supportingDocuments?.length || 0})
                  </div>

                  {!selectedRegUser.supportingDocuments || selectedRegUser.supportingDocuments.length === 0 ? (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      No supporting documents uploaded.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {selectedRegUser.supportingDocuments.map((doc, idx) => {
                        const isImage =
                          doc.mimeType?.startsWith('image/') ||
                          /\.(png|jpe?g|webp|gif)$/i.test(doc.fileName || doc.fileUrl || '');

                        return (
                          <div
                            key={idx}
                            style={{
                              background: 'var(--bg-card)',
                              border: '1px solid var(--border-subtle)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '0.6rem 0.75rem',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '0.45rem',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                              <div>
                                <span className="badge badge-gold" style={{ fontSize: '0.64rem', marginRight: '0.45rem' }}>
                                  {(doc.documentType || 'document').replace(/_/g, ' ')}
                                </span>
                                <strong style={{ color: '#fff', fontSize: '0.84rem' }}>
                                  {doc.title || doc.fileName || `Document #${idx + 1}`}
                                </strong>
                              </div>
                              {doc.fileUrl && (
                                <a
                                  href={resolveBackendUrl(doc.fileUrl)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-secondary btn-sm"
                                  style={{ fontSize: '0.75rem', padding: '0.25rem 0.65rem' }}
                                >
                                  <ExternalLink size={12} /> Open / Download
                                </a>
                              )}
                            </div>

                            {isImage && doc.fileUrl && (
                              <img
                                src={resolveBackendUrl(doc.fileUrl)}
                                alt={doc.title || 'Supporting document'}
                                style={{ maxHeight: '180px', width: 'auto', objectFit: 'contain', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <button onClick={() => setSelectedRegUser(null)} className="btn btn-secondary btn-sm">
                  Close
                </button>
                {selectedRegUser.accountStatus !== 'rejected' && selectedRegUser.role !== 'admin' && (
                  <button
                    onClick={() => {
                      handleUserStatus(selectedRegUser._id, 'rejected');
                      setSelectedRegUser(null);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ color: '#f87171', borderColor: 'rgba(248, 113, 113, 0.35)' }}
                  >
                    <UserX size={15} /> Decline Registration
                  </button>
                )}
                {selectedRegUser.accountStatus !== 'active' && (
                  <button
                    onClick={() => {
                      handleUserStatus(selectedRegUser._id, 'active');
                      setSelectedRegUser(null);
                    }}
                    className="btn btn-primary btn-sm"
                  >
                    <UserCheck size={15} /> Approve & Unlock Dashboard
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
