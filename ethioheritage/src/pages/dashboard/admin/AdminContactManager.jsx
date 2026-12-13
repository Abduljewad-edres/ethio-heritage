import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  Eye,
  Send,
  Save,
  MessageSquare,
  Sparkles,
  X,
  Globe,
} from 'lucide-react';
import api from '../../../services/api';

export default function AdminContactManager({ initialTab = 'inbox' }) {
  const [activeTab, setActiveTab] = useState(initialTab); // 'inbox' | 'channels'
  const [messages, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected message for viewing
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Official contact channels state
  const [contactInfo, setContactInfo] = useState({
    email: '',
    supportEmail: '',
    phone: '',
    emergencyPhone: '',
    telegram: '',
    website: '',
    addressEn: '',
    addressOm: '',
    addressAm: '',
    hoursEn: '',
    hoursOm: '',
    hoursAm: '',
  });
  const [savingInfo, setSavingInfo] = useState(false);
  const [infoSuccessMsg, setInfoSuccessMsg] = useState('');
  const [infoErrorMsg, setInfoErrorMsg] = useState('');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/contact?status=${statusFilter}&search=${encodeURIComponent(searchQuery)}`);
      if (res.data?.messages) {
        setMessages(res.data.messages);
        setUnreadCount(res.data.unreadCount ?? 0);
      }
    } catch (err) {
      console.error('Error fetching contact messages:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchContactInfo = async () => {
    try {
      const res = await api.get('/contact/info');
      if (res.data?.contactInfo) {
        const ci = res.data.contactInfo;
        setContactInfo({
          email: ci.email || '',
          supportEmail: ci.supportEmail || '',
          phone: ci.phone || '',
          emergencyPhone: ci.emergencyPhone || '',
          telegram: ci.telegram || '',
          website: ci.website || '',
          addressEn: ci.address?.en || (typeof ci.address === 'string' ? ci.address : ''),
          addressOm: ci.address?.om || '',
          addressAm: ci.address?.am || '',
          hoursEn: ci.officeHours?.en || (typeof ci.officeHours === 'string' ? ci.officeHours : ''),
          hoursOm: ci.officeHours?.om || '',
          hoursAm: ci.officeHours?.am || '',
        });
      }
    } catch (err) {
      console.error('Error fetching contact info:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const openMessageModal = async (msg) => {
    setSelectedMsg(msg);
    setAdminNotes(msg.adminNotes || '');

    // If message was unread, automatically mark as read
    if (msg.status === 'unread') {
      try {
        await api.patch(`/contact/${msg._id}/status`, { status: 'read' });
        msg.status = 'read';
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (err) {
        console.warn('Failed auto-marking message as read:', err);
      }
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!selectedMsg) return;
    setUpdatingStatus(true);
    try {
      const res = await api.patch(`/contact/${selectedMsg._id}/status`, {
        status: newStatus,
        adminNotes,
      });
      if (res.data?.contactMessage) {
        setSelectedMsg(res.data.contactMessage);
      }
      fetchMessages();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedMsg) return;
    setUpdatingStatus(true);
    try {
      await api.patch(`/contact/${selectedMsg._id}/status`, {
        adminNotes,
      });
      fetchMessages();
      alert('Internal curator notes updated successfully.');
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving notes.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDeleteMessage = async (msgId) => {
    if (!window.confirm('Are you sure you want to delete this contact message?')) return;
    try {
      await api.delete(`/contact/${msgId}`);
      setSelectedMsg(null);
      fetchMessages();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting message.');
    }
  };

  const handleSaveContactInfo = async (e) => {
    e.preventDefault();
    setSavingInfo(true);
    setInfoSuccessMsg('');
    setInfoErrorMsg('');

    try {
      const payload = {
        email: contactInfo.email.trim(),
        supportEmail: contactInfo.supportEmail.trim(),
        phone: contactInfo.phone.trim(),
        emergencyPhone: contactInfo.emergencyPhone.trim(),
        telegram: contactInfo.telegram.trim(),
        website: contactInfo.website.trim(),
        address: {
          en: contactInfo.addressEn.trim(),
          om: contactInfo.addressOm.trim(),
          am: contactInfo.addressAm.trim(),
        },
        officeHours: {
          en: contactInfo.hoursEn.trim(),
          om: contactInfo.hoursOm.trim(),
          am: contactInfo.hoursAm.trim(),
        },
      };

      await api.put('/contact/info', payload);
      setInfoSuccessMsg('Official Contact Details updated successfully and published to /contact!');
      setTimeout(() => setInfoSuccessMsg(''), 3000);
    } catch (err) {
      setInfoErrorMsg(err.response?.data?.message || 'Error updating contact info.');
    } finally {
      setSavingInfo(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Banner */}
      <div className="card-glass" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>
            <Mail size={16} /> Discovery Tool: Contact Center & Curatorial Inbox
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0' }}>
            Contact Inquiries & Communications Authority
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Inspect incoming dispatches from researchers and visitors, and configure official organizational channels. Unread: <strong>{unreadCount}</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href="/contact"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <ExternalLink size={14} /> Open Public /contact Page
          </a>
        </div>
      </div>

      {/* Sub-tab Switcher */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
        <button
          onClick={() => setActiveTab('inbox')}
          className={`btn btn-sm ${activeTab === 'inbox' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-full)' }}
        >
          <MessageSquare size={14} />
          Incoming Dispatches
          {unreadCount > 0 && (
            <span style={{ background: '#ef4444', color: '#fff', fontSize: '0.72rem', padding: '0.1rem 0.45rem', borderRadius: 'var(--radius-full)', fontWeight: 700, marginLeft: '0.3rem' }}>
              {unreadCount} NEW
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('channels')}
          className={`btn btn-sm ${activeTab === 'channels' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: 'var(--radius-full)' }}
        >
          <Phone size={14} />
          Edit Official Contact Info
        </button>
      </div>

      {/* TAB 1: INBOX */}
      {activeTab === 'inbox' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Filter Bar */}
          <div className="card-glass" style={{ padding: '1rem 1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '240px', background: 'var(--bg-deep)', padding: '0.45rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by sender, email, or subject keywords..."
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.85rem' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Filter size={15} color="var(--gold-primary)" />
              {['all', 'unread', 'read', 'replied'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ textTransform: 'capitalize', fontSize: '0.78rem', padding: '0.3rem 0.65rem' }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Table */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              Loading dispatches...
            </div>
          ) : messages.length === 0 ? (
            <div className="card-glass" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <Mail size={40} color="var(--gold-primary)" style={{ margin: '0 auto 1rem', opacity: 0.6 }} />
              <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.4rem' }}>No Messages in this View</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Messages submitted through the public contact form appear here instantly.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.map((msg) => (
                <div
                  key={msg._id}
                  onClick={() => openMessageModal(msg)}
                  className="card-glass"
                  style={{
                    padding: '1.25rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: msg.status === 'unread' ? 'rgba(217, 119, 6, 0.08)' : 'rgba(15, 23, 42, 0.6)',
                    borderLeft: msg.status === 'unread' ? '3px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
                      <span style={{ fontWeight: 700, color: msg.status === 'unread' ? '#fff' : '#d1d5db', fontSize: '0.95rem' }}>
                        {msg.fullName}
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        &lt;{msg.email}&gt;
                      </span>
                      <span
                        className={`badge ${
                          msg.status === 'unread'
                            ? 'badge-gold'
                            : msg.status === 'replied'
                            ? 'badge-emerald'
                            : 'badge-secondary'
                        }`}
                        style={{ textTransform: 'capitalize', fontSize: '0.7rem' }}
                      >
                        {msg.status}
                      </span>
                    </div>

                    <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                      {msg.subject}
                    </div>

                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {msg.message}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openMessageModal(msg);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '0.4rem', fontSize: '0.78rem', padding: '0.25rem 0.55rem' }}
                    >
                      <Eye size={13} /> View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EDIT OFFICIAL CONTACT INFO */}
      {activeTab === 'channels' && (
        <form onSubmit={handleSaveContactInfo} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {infoErrorMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
              <AlertCircle size={16} /> {infoErrorMsg}
            </div>
          )}

          {infoSuccessMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid #34d399', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} /> {infoSuccessMsg}
            </div>
          )}

          <div className="card-glass" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={18} color="var(--gold-primary)" /> Official Email & Phone Directory
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Public Inquiries Email
                </label>
                <input
                  type="email"
                  required
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  placeholder="info@heritage360.et"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Curator Support Email
                </label>
                <input
                  type="email"
                  required
                  value={contactInfo.supportEmail}
                  onChange={(e) => setContactInfo({ ...contactInfo, supportEmail: e.target.value })}
                  placeholder="contact@heritage360.et"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Primary Phone
                </label>
                <input
                  type="text"
                  required
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  placeholder="+251 11 123 4567"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Emergency Curatorial Line
                </label>
                <input
                  type="text"
                  value={contactInfo.emergencyPhone}
                  onChange={(e) => setContactInfo({ ...contactInfo, emergencyPhone: e.target.value })}
                  placeholder="+251 91 122 3344"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Telegram Channel / Handle
                </label>
                <input
                  type="text"
                  value={contactInfo.telegram}
                  onChange={(e) => setContactInfo({ ...contactInfo, telegram: e.target.value })}
                  placeholder="@Heritage360Ethiopia"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Official Portal Web URL
                </label>
                <input
                  type="text"
                  value={contactInfo.website}
                  onChange={(e) => setContactInfo({ ...contactInfo, website: e.target.value })}
                  placeholder="https://heritage360.et"
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>
            </div>
          </div>

          <div className="card-glass" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={18} color="#34d399" /> Trilingual Physical Headquarters Address
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Address (English)
                </label>
                <textarea
                  rows={2}
                  value={contactInfo.addressEn}
                  onChange={(e) => setContactInfo({ ...contactInfo, addressEn: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Address (Afaan Oromoo)
                </label>
                <textarea
                  rows={2}
                  value={contactInfo.addressOm}
                  onChange={(e) => setContactInfo({ ...contactInfo, addressOm: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Address (Amharic)
                </label>
                <textarea
                  rows={2}
                  value={contactInfo.addressAm}
                  onChange={(e) => setContactInfo({ ...contactInfo, addressAm: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>
            </div>
          </div>

          <div className="card-glass" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={18} color="#60a5fa" /> Archival Operating Working Hours
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Hours (English)
                </label>
                <input
                  type="text"
                  value={contactInfo.hoursEn}
                  onChange={(e) => setContactInfo({ ...contactInfo, hoursEn: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Hours (Afaan Oromoo)
                </label>
                <input
                  type="text"
                  value={contactInfo.hoursOm}
                  onChange={(e) => setContactInfo({ ...contactInfo, hoursOm: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                  Hours (Amharic)
                </label>
                <input
                  type="text"
                  value={contactInfo.hoursAm}
                  onChange={(e) => setContactInfo({ ...contactInfo, hoursAm: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.88rem' }}
                />
              </div>
            </div>
          </div>

          {/* Live Visitor /contact Page Preview */}
          <div className="card-glass" style={{ padding: '1.75rem', background: 'radial-gradient(ellipse at top, rgba(20, 24, 34, 0.95), rgba(13, 15, 20, 0.98))', border: '1px solid var(--border-gold)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 700, fontSize: '0.85rem' }}>
                <Eye size={16} /> Live Preview: How Public Visitors See It on /contact
              </div>
              <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>Real-time Preview</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', fontSize: '0.88rem' }}>
              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-primary)', fontWeight: 600, marginBottom: '0.4rem' }}>
                  <MapPin size={15} /> Physical Headquarters
                </div>
                <div style={{ color: '#fff', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  {contactInfo.addressEn || 'National Archives & Heritage Center, Churchill Avenue, Addis Ababa, Ethiopia'}
                </div>
              </div>

              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontWeight: 600, marginBottom: '0.4rem' }}>
                  <Mail size={15} /> Official Inquiries
                </div>
                <div style={{ color: 'var(--gold-primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                  {contactInfo.email || 'info@heritage360.et'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  Support: {contactInfo.supportEmail || 'contact@heritage360.et'}
                </div>
              </div>

              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#60a5fa', fontWeight: 600, marginBottom: '0.4rem' }}>
                  <Phone size={15} /> Direct Telephone
                </div>
                <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>
                  {contactInfo.phone || '+251 11 123 4567'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  Hotline: {contactInfo.emergencyPhone || '+251 91 122 3344'}
                </div>
              </div>

              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a855f7', fontWeight: 600, marginBottom: '0.4rem' }}>
                  <Clock size={15} /> Archival Hours
                </div>
                <div style={{ color: '#fff', fontSize: '0.82rem', lineHeight: 1.45 }}>
                  {contactInfo.hoursEn || 'Monday – Friday: 8:30 AM – 5:30 PM (EAT)'}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="submit" disabled={savingInfo} className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '0.95rem' }}>
              <Save size={17} />
              <span>{savingInfo ? 'Saving Channels...' : 'Save & Publish Contact Details'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Message Detail Modal */}
      {selectedMsg && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(5, 7, 12, 0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card-glass responsive-card-pad" style={{ width: '100%', maxWidth: '720px', maxHeight: '90vh', overflowY: 'auto', background: '#0e121b', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={20} color="var(--gold-primary)" />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                  Incoming Visitor Dispatch
                </h3>
              </div>
              <button onClick={() => setSelectedMsg(null)} style={{ background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Sender Metadata Card */}
            <div style={{ background: 'var(--bg-deep)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <div style={{ color: 'var(--text-muted)' }}>From:</div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>{selectedMsg.fullName}</div>
                <div style={{ color: 'var(--gold-primary)' }}>{selectedMsg.email}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Received Date:</div>
                <div style={{ color: '#fff' }}>{new Date(selectedMsg.createdAt).toLocaleString()}</div>
                <div style={{ marginTop: '0.25rem' }}>
                  <span className={`badge ${selectedMsg.status === 'replied' ? 'badge-emerald' : 'badge-gold'}`} style={{ textTransform: 'capitalize' }}>
                    Status: {selectedMsg.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Subject & Message Content */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Subject:</div>
              <h4 style={{ fontSize: '1.15rem', color: '#fff', fontWeight: 700, marginBottom: '0.75rem' }}>
                {selectedMsg.subject}
              </h4>
              <div style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', color: '#e5e7eb', lineHeight: 1.7, fontSize: '0.92rem', whiteSpace: 'pre-wrap' }}>
                {selectedMsg.message}
              </div>
            </div>

            {/* Quick Email Reply Shortcut */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <a
                href={`mailto:${selectedMsg.email}?subject=Re: ${encodeURIComponent(selectedMsg.subject)}`}
                className="btn btn-primary btn-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Send size={14} /> Reply via Direct Email ({selectedMsg.email})
              </a>

              <select
                value={selectedMsg.status}
                onChange={(e) => handleUpdateStatus(e.target.value)}
                disabled={updatingStatus}
                style={{ padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.82rem' }}
              >
                <option value="unread">Mark as Unread</option>
                <option value="read">Mark as Read</option>
                <option value="replied">Mark as Replied</option>
                <option value="archived">Mark as Archived</option>
              </select>
            </div>

            {/* Internal Admin Resolution Notes */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#e5e7eb', marginBottom: '0.35rem' }}>
                Internal Curator Action Notes (Visible to Administrators only)
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Write notes regarding follow-up actions, archive acquisitions, or resolutions taken..."
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.85rem' }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  disabled={updatingStatus}
                  className="btn btn-secondary btn-sm"
                >
                  Save Internal Notes
                </button>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <button
                type="button"
                onClick={() => handleDeleteMessage(selectedMsg._id)}
                className="btn btn-sm"
                style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}
              >
                <Trash2 size={14} /> Delete Dispatch
              </button>

              <button type="button" onClick={() => setSelectedMsg(null)} className="btn btn-secondary btn-sm">
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

