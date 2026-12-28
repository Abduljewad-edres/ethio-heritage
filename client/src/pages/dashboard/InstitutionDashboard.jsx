import React, { useState, useEffect } from 'react';
import { Building2, ShieldCheck, Mail, Globe, MapPin, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function InstitutionDashboard() {
  const { user } = useAuth();
  const [institution, setInstitution] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstitution = async () => {
      setLoading(true);
      try {
        const res = await api.get('/institutions');
        if (res.data?.institutions && res.data.institutions.length > 0) {
          setInstitution(res.data.institutions[0]);
        }
      } catch (err) {
        console.error('Error fetching institution:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchInstitution();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      <div className="card-glass" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
        <BrandLogo size={50} />
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
            Cultural Institution Portal (SRS 11.4)
          </div>
          <h1 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
            {institution?.institutionName || 'National Museum of Ethiopia'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Authorized Institutional Representative: <strong>{user?.fullName}</strong>
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={18} color="var(--gold-primary)" />
            Institution Details
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</span>
              <div>
                <span className="badge badge-green" style={{ marginTop: '0.2rem' }}>
                  <ShieldCheck size={12} /> Verified Cultural Institution
                </span>
              </div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Classification</span>
              <div style={{ fontWeight: 600, color: '#fff' }}>National Cultural Museum</div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Contact Email</span>
              <div style={{ color: 'var(--gold-primary)' }}>info@nationalmuseum.gov.et</div>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Address</span>
              <div style={{ color: '#fff' }}>King George VI Street, Addis Ababa</div>
            </div>
          </div>
        </div>

        <div className="card-glass" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
            Authorized Publishing Privileges
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
            As a verified institutional partner on Heritage360, your submitted records, high-resolution photographs, and archival documents receive expedited review from the national historical board.
          </p>
          <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={15} /> All Verification Checks Passed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

