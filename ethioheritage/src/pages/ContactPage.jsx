import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck, AlertCircle, Globe } from 'lucide-react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [contactInfo, setContactInfo] = useState(null);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const res = await api.get('/contact/info');
        if (res.data?.contactInfo) {
          setContactInfo(res.data.contactInfo);
        }
      } catch (err) {
        console.warn('Failed to fetch contact settings:', err);
      }
    };
    fetchInfo();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/contact', formData);
      if (res.data?.success) {
        setSubmittedData(res.data.contactMessage || formData);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to deliver message. Please ensure the server is online and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const getLocalizedAddress = () => {
    if (!contactInfo?.address) {
      return 'National Archives & Heritage Center, Churchill Avenue, Addis Ababa, Ethiopia';
    }
    if (typeof contactInfo.address === 'object') {
      return (
        contactInfo.address[language] ||
        contactInfo.address.en ||
        contactInfo.address.am ||
        contactInfo.address.om ||
        'National Archives & Heritage Center, Churchill Avenue, Addis Ababa, Ethiopia'
      );
    }
    return contactInfo.address;
  };

  const getLocalizedHours = () => {
    if (!contactInfo?.officeHours) {
      return 'Monday – Friday: 8:30 AM – 5:30 PM (EAT)';
    }
    if (typeof contactInfo.officeHours === 'object') {
      return (
        contactInfo.officeHours[language] ||
        contactInfo.officeHours.en ||
        contactInfo.officeHours.am ||
        contactInfo.officeHours.om ||
        'Monday – Friday: 8:30 AM – 5:30 PM (EAT)'
      );
    }
    return contactInfo.officeHours;
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '3rem', paddingBottom: '6rem', maxWidth: '960px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="badge badge-gold" style={{ marginBottom: '0.6rem' }}>
          Connect with Heritage360
        </div>
        <h1 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
          Get in Touch with Our Curators
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '640px', margin: '0 auto' }}>
          Have inquiries, oral history materials, institutional partnership proposals, or historical corrections? Send a direct dispatch to our administration team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '2rem', alignItems: 'start' }}>
        {/* Contact Info Sidebar */}
        <div className="card-glass" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={20} color="var(--gold-primary)" /> Official Headquarters
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(217, 119, 6, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={18} color="var(--gold-primary)" />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Physical Address</div>
                <div style={{ color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '0.2rem' }}>
                  {getLocalizedAddress()}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(52, 211, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={18} color="#34d399" />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Direct Inquiries</div>
                <div style={{ color: 'var(--gold-primary)', marginTop: '0.2rem' }}>
                  {contactInfo?.email || 'info@heritage360.et'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>
                  {contactInfo?.supportEmail || 'contact@heritage360.et'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(96, 165, 250, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={18} color="#60a5fa" />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Curatorial Line</div>
                <div style={{ color: '#fff', marginTop: '0.2rem' }}>
                  {contactInfo?.phone || '+251 11 123 4567'}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>
                  Hotline: {contactInfo?.emergencyPhone || '+251 91 122 3344'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Clock size={18} color="#a855f7" />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Archival Working Hours</div>
                <div style={{ color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '0.2rem' }}>
                  {getLocalizedHours()}
                </div>
              </div>
            </div>

            {contactInfo?.telegram && (
              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Send size={18} color="#38bdf8" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Official Telegram</div>
                  <div style={{ color: '#38bdf8', marginTop: '0.2rem' }}>
                    {contactInfo.telegram.startsWith('http') ? (
                      <a href={contactInfo.telegram} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                        {contactInfo.telegram}
                      </a>
                    ) : (
                      contactInfo.telegram
                    )}
                  </div>
                </div>
              </div>
            )}

            {contactInfo?.website && (
              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Globe size={18} color="var(--gold-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#e5e7eb' }}>Heritage Portal</div>
                  <div style={{ color: 'var(--gold-primary)', marginTop: '0.2rem' }}>
                    <a href={contactInfo.website.startsWith('http') ? contactInfo.website : `https://${contactInfo.website}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                      {contactInfo.website}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34d399', display: 'inline-block' }}></span>
            Administrative Inbox monitored live 24/7.
          </div>
        </div>

        {/* Contact Form */}
        <div className="card-glass" style={{ padding: '2.5rem' }}>
          {submittedData ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }} className="animate-fade-in">
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(52, 211, 153, 0.15)', margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={36} color="#34d399" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.6rem' }}>
                Message Successfully Reached Admin!
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Thank you, <strong style={{ color: '#fff' }}>{submittedData.fullName}</strong>. Your message regarding <span style={{ color: 'var(--gold-primary)' }}>"{submittedData.subject}"</span> has been securely stored in the administrative database and dispatched to the platform curators.
              </p>

              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', textAlign: 'left', marginBottom: '1.75rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  <span>Status:</span>
                  <span className="badge badge-emerald">Dispatched to Admin</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>Sender Email:</span>
                  <span style={{ color: '#fff' }}>{submittedData.email}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  setFormData({ fullName: '', email: '', subject: '', message: '' });
                }}
                className="btn btn-secondary"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>
                Send Dispatch to Administrators
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                All submissions appear live inside the Administrator Dashboard inbox.
              </p>

              {error && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
                    Full Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Dr. Kassahun Abebe"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
                    Email Address <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@organization.et"
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
                  Subject / Inquiry Type <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Oral History Donation / Correction / Partnership"
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: '#e5e7eb' }}>
                  Detailed Message <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <textarea
                  rows={5}
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write full details, references, or inquiries for the curatorial committee..."
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', color: '#fff', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
              >
                <Send size={16} />
                <span>{loading ? 'Transmitting to Admin...' : 'Send Message to Admin'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
