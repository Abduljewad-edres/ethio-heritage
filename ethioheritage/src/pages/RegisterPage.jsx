import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Compass,
  Mail,
  Lock,
  User,
  UserPlus,
  AlertCircle,
  Shield,
  Building2,
  Clock,
  CheckCircle2,
  Phone,
  MapPin,
  GraduationCap,
  FileText,
  Upload,
  Plus,
  Trash2,
  Link as LinkIcon,
  Briefcase,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const DOC_TYPES = [
  { value: 'education', label: 'Education Degree / Diploma' },
  { value: 'certificate', label: 'Academic Transcript / Certificate' },
  { value: 'cv', label: 'CV / Academic Resume' },
  { value: 'license', label: 'Institutional License / Charter' },
  { value: 'id_card', label: 'National / Institutional ID' },
  { value: 'recommendation', label: 'Recommendation / Authorization Letter' },
  { value: 'other', label: 'Other Supporting Document' },
];

const inputStyle = {
  width: '100%',
  padding: '0.55rem 0.8rem',
  background: 'var(--bg-deep)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
  color: '#fff',
  fontSize: '0.86rem',
  outline: 'none',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 600,
  marginBottom: '0.3rem',
  color: '#e5e7eb',
};

export default function RegisterPage() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRole = searchParams.get('role') || 'user';
  const [role, setRole] = useState(['user', 'historian', 'institution'].includes(initialRole) ? initialRole : 'user');

  // Common Account & Personal Info
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('Ethiopia');
  const [password, setPassword] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('en');

  // Education & Role-specific Info
  const [highestDegree, setHighestDegree] = useState('');
  const [universityName, setUniversityName] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [academicSpecialization, setAcademicSpecialization] = useState('');
  const [affiliationInstitution, setAffiliationInstitution] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [publicationsOrLinks, setPublicationsOrLinks] = useState('');
  const [motivationStatement, setMotivationStatement] = useState('');
  const [occupation, setOccupation] = useState('');

  // Institution fields
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('museum');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [yearEstablished, setYearEstablished] = useState('');
  const [representativeTitle, setRepresentativeTitle] = useState('');
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');

  // Education & Supporting Documents list
  const [documents, setDocuments] = useState([
    {
      documentType: 'education',
      title: '',
      fileUrl: '',
      fileName: '',
      mimeType: '',
      uploading: false,
      uploadError: '',
    },
  ]);

  const [pendingRecord, setPendingRecord] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddDocument = () => {
    setDocuments((prev) => [
      ...prev,
      {
        documentType: 'certificate',
        title: '',
        fileUrl: '',
        fileName: '',
        mimeType: '',
        uploading: false,
        uploadError: '',
      },
    ]);
  };

  const handleRemoveDocument = (idx) => {
    setDocuments((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDocumentFieldChange = (idx, field, value) => {
    setDocuments((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  };

  const handleDocumentFileUpload = async (idx, file) => {
    if (!file) return;
    setDocuments((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], uploading: true, uploadError: '' };
      return next;
    });

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await api.post('/auth/upload-document', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setDocuments((prev) => {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          fileUrl: res.data.fileUrl,
          fileName: res.data.fileName || file.name,
          mimeType: res.data.mimeType || file.type,
          title: next[idx].title || file.name.replace(/\.[^/.]+$/, ''),
          uploading: false,
          uploadError: '',
        };
        return next;
      });
    } catch (err) {
      setDocuments((prev) => {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          uploading: false,
          uploadError: err.response?.data?.message || 'Upload failed. Please try a PDF/image under 8MB or paste a link.',
        };
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (documents.some((d) => d.uploading)) {
      setError('Please wait for your document upload to finish before submitting.');
      return;
    }

    const validDocuments = documents
      .filter((d) => d.fileUrl.trim())
      .map(({ documentType, title, fileUrl, fileName, mimeType }) => ({
        documentType,
        title: title.trim() || fileName || 'Supporting Document',
        fileUrl: fileUrl.trim(),
        fileName,
        mimeType,
      }));

    if ((role === 'historian' || role === 'institution') && validDocuments.length === 0) {
      setError(
        role === 'historian'
          ? 'Please upload at least one educational degree, certificate, or supporting document (or provide a document link) for admin verification.'
          : 'Please upload at least one official institution registration license or authorization document (or provide a link) for admin verification.'
      );
      return;
    }

    setLoading(true);

    try {
      const data = await register({
        fullName,
        email,
        password,
        preferredLanguage,
        role,
        phone,
        city,
        region,
        country,
        occupation,
        bio: motivationStatement,
        highestDegree,
        universityName,
        graduationYear,
        academicSpecialization,
        affiliationInstitution,
        yearsOfExperience: yearsOfExperience ? Number(yearsOfExperience) : 0,
        publicationsOrLinks,
        motivationStatement,
        institutionName,
        institutionType,
        registrationNumber,
        yearEstablished,
        representativeTitle,
        contactPhone: phone,
        address,
        website,
        supportingDocuments: validDocuments,
      });

      if (data.pendingApproval || data.user?.accountStatus !== 'active' || !data.token) {
        setPendingRecord({
          fullName: data.user?.fullName || fullName,
          email: data.user?.email || email,
          role: data.user?.role || role,
          documentsCount: validDocuments.length,
          message:
            data.message ||
            'Your complete application and supporting documents have been sent to the administrator for review. Once approved, you can sign in and access your dashboard.',
        });
        return;
      }

      const userRole = data.user?.role;
      if (userRole === 'historian') navigate('/dashboard/historian');
      else if (userRole === 'institution') navigate('/dashboard/institution');
      else navigate('/dashboard/user');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (pendingRecord) {
    return (
      <div className="container animate-fade-in" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
        <div className="card-glass responsive-card-pad" style={{ width: '100%', maxWidth: '560px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', border: '2px solid var(--gold-primary)', margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={32} color="var(--gold-primary)" />
          </div>

          <div className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
            Pending Administrator Approval
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(1.45rem, 3.5vw, 1.85rem)', fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
            Full Application Submitted
          </h1>

          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
            {pendingRecord.message}
          </p>

          <div style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', textAlign: 'left', marginBottom: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.86rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>Applicant Name:</span>
              <strong style={{ color: '#fff' }}>{pendingRecord.fullName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>Email:</span>
              <strong style={{ color: 'var(--gold-primary)' }}>{pendingRecord.email}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>Account Type:</span>
              <strong style={{ color: '#fff', textTransform: 'capitalize' }}>{pendingRecord.role}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>Attached Documents:</span>
              <strong style={{ color: '#34d399' }}>{pendingRecord.documentsCount} document(s)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>Status:</span>
              <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>Awaiting Admin Review</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/login" className="btn btn-primary btn-sm">
              <CheckCircle2 size={16} /> Go to Login
            </Link>
            <Link to="/" className="btn btn-secondary btn-sm">
              Explore Public Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="card-glass responsive-card-pad" style={{ width: '100%', maxWidth: '680px' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #f59e0b, #b45309)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Compass size={28} color="#111827" />
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.45rem, 3.5vw, 1.85rem)', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
            Join Heritage360 — Full Registration Application
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Submit your complete profile, credentials, and supporting documents for administrator approval before accessing your dashboard.
          </p>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
          {/* Role Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: '#e5e7eb' }}>
              1. Select Account Type <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
              <button
                type="button"
                onClick={() => setRole('user')}
                style={{
                  padding: '0.7rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'user' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'user' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'user' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <User size={16} style={{ margin: '0 auto 0.25rem' }} />
                Member / Other
              </button>

              <button
                type="button"
                onClick={() => setRole('historian')}
                style={{
                  padding: '0.7rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'historian' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'historian' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'historian' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <Shield size={16} style={{ margin: '0 auto 0.25rem' }} />
                Historian
              </button>

              <button
                type="button"
                onClick={() => setRole('institution')}
                style={{
                  padding: '0.7rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                  background: role === 'institution' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-deep)',
                  border: role === 'institution' ? '2px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                  color: role === 'institution' ? 'var(--gold-primary)' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <Building2 size={16} style={{ margin: '0 auto 0.25rem' }} />
                Institution
              </button>
            </div>
          </div>

          {/* 2. Personal & Contact Information */}
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <User size={15} /> 2. Personal & Contact Details
            </div>

            <div className="grid-2" style={{ gap: '0.75rem' }}>
              <div>
                <label style={labelStyle}>Full Name <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.75rem' }}>
                  <User size={15} color="var(--text-muted)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Abebe Bikila"
                    style={{ width: '100%', padding: '0.55rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.86rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Email Address <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.75rem' }}>
                  <Mail size={15} color="var(--text-muted)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.et"
                    style={{ width: '100%', padding: '0.55rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.86rem' }}
                  />
                </div>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '0.75rem' }}>
              <div>
                <label style={labelStyle}>Phone Number <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.75rem' }}>
                  <Phone size={15} color="var(--text-muted)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 234 5678"
                    style={{ width: '100%', padding: '0.55rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.86rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Preferred Language</label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  style={inputStyle}
                >
                  <option value="en">English</option>
                  <option value="om">Afaan Oromoo</option>
                  <option value="am">አማርኛ (Amharic)</option>
                </select>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '0.75rem' }}>
              <div>
                <label style={labelStyle}>City / Town <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.75rem' }}>
                  <MapPin size={15} color="var(--text-muted)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Addis Ababa, Gondar, Adama"
                    style={{ width: '100%', padding: '0.55rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.86rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Region / State & Country</label>
                <div className="grid-2" style={{ gap: '0.45rem' }}>
                  <input
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="Region (e.g. Oromia)"
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Account Password <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.75rem' }}>
                <Lock size={15} color="var(--text-muted)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  style={{ width: '100%', padding: '0.55rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.86rem' }}
                />
              </div>
            </div>
          </div>

          {/* 3. Role-Specific Educational & Professional Application Information */}
          {role === 'historian' && (
            <div style={{ background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <GraduationCap size={16} /> 3. Historian Academic & Professional Credentials
              </div>

              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <label style={labelStyle}>Highest Educational Qualification <span style={{ color: '#ef4444' }}>*</span></label>
                  <select
                    required
                    value={highestDegree}
                    onChange={(e) => setHighestDegree(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="">Select qualification...</option>
                    <option value="PhD / Doctorate">PhD / Doctorate</option>
                    <option value="Master's Degree (MA / MSc)">Master's Degree (MA / MSc)</option>
                    <option value="Bachelor's Degree (BA / BSc)">Bachelor's Degree (BA / BSc)</option>
                    <option value="Traditional / Religious Scholar">Traditional / Religious Scholar</option>
                    <option value="Diploma / Specialized Certificate">Diploma / Specialized Certificate</option>
                    <option value="Other Academic Credential">Other Academic Credential</option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Field of Study / Specialization <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    required
                    value={academicSpecialization}
                    onChange={(e) => setAcademicSpecialization(e.target.value)}
                    placeholder="e.g. Ethiopian Medieval History & Archaeology"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-1-2">
                <div>
                  <label style={labelStyle}>Graduation Year</label>
                  <input
                    type="text"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    placeholder="e.g. 2018"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>University / Graduating Institution <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    required
                    value={universityName}
                    onChange={(e) => setUniversityName(e.target.value)}
                    placeholder="e.g. Addis Ababa University / Jimma University"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-1-2">
                <div>
                  <label style={labelStyle}>Years Experience <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                    placeholder="e.g. 5"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Current Institutional Affiliation</label>
                  <input
                    type="text"
                    value={affiliationInstitution}
                    onChange={(e) => setAffiliationInstitution(e.target.value)}
                    placeholder="e.g. Institute of Ethiopian Studies or Independent Scholar"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Publications, Research Links, or ORCID (Optional)</label>
                <input
                  type="text"
                  value={publicationsOrLinks}
                  onChange={(e) => setPublicationsOrLinks(e.target.value)}
                  placeholder="https://orcid.org/... or notable papers/articles"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Professional Biography & Motivation Statement <span style={{ color: '#ef4444' }}>*</span></label>
                <textarea
                  rows={3}
                  required
                  value={motivationStatement}
                  onChange={(e) => setMotivationStatement(e.target.value)}
                  placeholder="Describe your academic background, research expertise, and what cultural heritage records you plan to contribute..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {role === 'institution' && (
            <div style={{ background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.25)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Building2 size={16} /> 3. Institution Verification & Registration Information
              </div>

              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <label style={labelStyle}>Official Institution Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    required
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="e.g. National Heritage Museum"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Institution Type <span style={{ color: '#ef4444' }}>*</span></label>
                  <select
                    value={institutionType}
                    onChange={(e) => setInstitutionType(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="museum">Museum</option>
                    <option value="cultural_center">Cultural Center</option>
                    <option value="research_organization">Research Organization</option>
                    <option value="university">University</option>
                    <option value="heritage_institution">Heritage Institution</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <label style={labelStyle}>Registration / License Number</label>
                  <input
                    type="text"
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                    placeholder="e.g. ETH-CULT-2026-041"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Year Established</label>
                  <input
                    type="text"
                    value={yearEstablished}
                    onChange={(e) => setYearEstablished(e.target.value)}
                    placeholder="e.g. 1966"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <label style={labelStyle}>Your Official Title / Position <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    required
                    value={representativeTitle}
                    onChange={(e) => setRepresentativeTitle(e.target.value)}
                    placeholder="e.g. Director of Outreach / Head Archivist"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Official Website</label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://..."
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Street Address <span style={{ color: '#ef4444' }}>*</span></label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. King George VI Street, Addis Ababa"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Institution Mission & Archival Holdings Overview <span style={{ color: '#ef4444' }}>*</span></label>
                <textarea
                  rows={3}
                  required
                  value={motivationStatement}
                  onChange={(e) => setMotivationStatement(e.target.value)}
                  placeholder="Describe your institution's heritage collections, mandate, and collaboration goals..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {role === 'user' && (
            <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Briefcase size={15} /> 3. Background & Education Details
              </div>

              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <label style={labelStyle}>Occupation / Organization <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    required
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="e.g. Student, Educator, Community Elder, Guide"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Education Level / Field of Study</label>
                  <input
                    type="text"
                    value={highestDegree}
                    onChange={(e) => setHighestDegree(e.target.value)}
                    placeholder="e.g. BA in Anthropology / High School"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>University / School / Community Affiliation (Optional)</label>
                <input
                  type="text"
                  value={affiliationInstitution}
                  onChange={(e) => setAffiliationInstitution(e.target.value)}
                  placeholder="e.g. Hawassa University or Local Heritage Club"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Cultural Interests & Purpose for Joining <span style={{ color: '#ef4444' }}>*</span></label>
                <textarea
                  rows={3}
                  required
                  value={motivationStatement}
                  onChange={(e) => setMotivationStatement(e.target.value)}
                  placeholder="Tell administrators why you are joining Heritage360 and how you wish to participate..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {/* 4. Education & Supporting Documents Section (For ALL Applicant Roles) */}
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <FileText size={16} color="var(--gold-primary)" />
                  4. Education & Supporting Documents
                  {(role === 'historian' || role === 'institution') ? (
                    <span className="badge badge-gold" style={{ fontSize: '0.66rem' }}>Required</span>
                  ) : (
                    <span className="badge badge-green" style={{ fontSize: '0.66rem' }}>Recommended</span>
                  )}
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Upload PDF, Word (.doc/.docx), or image scans of your degrees, certificates, ID, CV, or license (max 8MB each), or paste a verified link.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddDocument}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.76rem', padding: '0.35rem 0.7rem' }}
              >
                <Plus size={14} /> Add Document
              </button>
            </div>

            {documents.map((doc, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-deep)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.85rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                    Document #{idx + 1}
                  </span>
                  {documents.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveDocument(idx)}
                      style={{ color: '#f87171', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  )}
                </div>

                <div className="grid-2" style={{ gap: '0.6rem' }}>
                  <div>
                    <label style={labelStyle}>Document Category</label>
                    <select
                      value={doc.documentType}
                      onChange={(e) => handleDocumentFieldChange(idx, 'documentType', e.target.value)}
                      style={inputStyle}
                    >
                      {DOC_TYPES.map((dt) => (
                        <option key={dt.value} value={dt.value}>
                          {dt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>Document Title / Description</label>
                    <input
                      type="text"
                      value={doc.title}
                      onChange={(e) => handleDocumentFieldChange(idx, 'title', e.target.value)}
                      placeholder="e.g. Master's Degree Certificate, ID Card"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '0.6rem', alignItems: 'end' }}>
                  <div>
                    <label style={labelStyle}>Upload File (PDF / Image / DOCX)</label>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        padding: '0.52rem 0.75rem',
                        background: doc.fileName ? 'rgba(52, 211, 153, 0.12)' : 'rgba(245, 158, 11, 0.1)',
                        border: doc.fileName ? '1px solid #34d399' : '1px dashed var(--border-gold)',
                        borderRadius: 'var(--radius-sm)',
                        color: doc.fileName ? '#34d399' : 'var(--gold-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Upload size={15} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '210px' }}>
                        {doc.uploading
                          ? 'Uploading...'
                          : doc.fileName
                          ? `✓ ${doc.fileName}`
                          : 'Choose File from Device'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.doc,.docx"
                        onChange={(e) => handleDocumentFileUpload(idx, e.target.files?.[0])}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>

                  <div>
                    <label style={labelStyle}>Or Paste Document Link (URL)</label>
                    <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '0 0.65rem' }}>
                      <LinkIcon size={14} color="var(--text-muted)" style={{ marginRight: '0.45rem', flexShrink: 0 }} />
                      <input
                        type="text"
                        value={doc.fileUrl}
                        onChange={(e) => handleDocumentFieldChange(idx, 'fileUrl', e.target.value)}
                        placeholder="https://drive.google.com/..."
                        style={{ width: '100%', padding: '0.52rem 0', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem' }}
                      />
                    </div>
                  </div>
                </div>

                {doc.uploadError && (
                  <div style={{ fontSize: '0.76rem', color: '#f87171' }}>
                    {doc.uploadError}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
            <UserPlus size={18} />
            <span>{loading ? 'Submitting Complete Application...' : 'Submit Full Application for Admin Approval'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Already have an approved account?{' '}
          <Link to="/login" style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>
            {t('login')}
          </Link>
        </div>
      </div>
    </div>
  );
}
