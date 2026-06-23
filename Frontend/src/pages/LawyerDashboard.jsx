import { useState, useEffect } from 'react';
import API from '../utils/api';
import { Spinner, Alert, StatusBadge, EmptyState } from '../components';

const SPECIALIZATIONS = ['Civil Law','Criminal Law','Family Law','Corporate Law','Property Law','Employment Law','Tax Law','Intellectual Property'];

export default function LawyerDashboard() {
  const [tab, setTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ specialization: '', barNumber: '', experience: '', consultationFee: '', location: '', bio: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [docUrl, setDocUrl] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [p, a] = await Promise.all([
          API.get('/lawyers/my-profile').catch(() => null),
          API.get('/appointments/lawyer').catch(() => ({ data: [] })),
        ]);
        if (p) { setProfile(p.data); setForm(p.data); }
        setAppointments(a.data);
      } finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault(); setMsg({ type: '', text: '' });
    try {
      if (profile) {
        const { data } = await API.put('/lawyers/profile', form);
        setProfile(data);
      } else {
        const { data } = await API.post('/lawyers/register', form);
        setProfile(data);
      }
      setMsg({ type: 'success', text: 'Profile saved!' });
    } catch (err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Save failed' }); }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/appointments/${id}/status`, { status });
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status } : a));
    } catch { alert('Status update failed'); }
  };

  const handleDocUpload = async () => {
    if (!docUrl) return;
    try {
      await API.post('/lawyers/upload-doc', { documentUrl: docUrl });
      setMsg({ type: 'success', text: 'Document added!' });
      setDocUrl('');
    } catch { setMsg({ type: 'error', text: 'Upload failed' }); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Lawyer Dashboard</h1>
        <p>Manage your profile, appointments, and earnings</p>
      </div>

      {!profile?.isVerified && (
        <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
          ⏳ Your profile is pending admin verification. Complete your profile and upload documents to get verified.
        </div>
      )}

      {/* Summary stats */}
      <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Requests', value: appointments.length },
          { label: 'Accepted', value: appointments.filter(a => a.status === 'accepted').length },
          { label: 'Completed', value: appointments.filter(a => a.status === 'completed').length },
        ].map(s => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-number">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs">
        {['appointments', 'profile', 'documents'].map(t => (
          <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </div>
        ))}
      </div>

      {/* Appointments tab */}
      {tab === 'appointments' && (
        appointments.length === 0 ? <EmptyState icon="📅" message="No appointment requests yet." /> :
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {appointments.map(apt => (
            <div className="card" key={apt._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ fontWeight: 600 }}>{apt.user?.name}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{apt.user?.email}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#64748b', marginTop: 4, flexWrap: 'wrap' }}>
                    <span>📅 {apt.date} at {apt.time}</span>
                    <span>📱 {apt.consultationType}</span>
                  </div>
                  {apt.notes && <p style={{ marginTop: 4, fontSize: '0.85rem', color: '#475569' }}>📝 {apt.notes}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                  <StatusBadge status={apt.status} />
                  {apt.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-success btn-sm" onClick={() => handleStatusUpdate(apt._id, 'accepted')}>Accept</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleStatusUpdate(apt._id, 'rejected')}>Reject</button>
                    </div>
                  )}
                  {apt.status === 'accepted' && (
                    <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(apt._id, 'completed')}>Mark Complete</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Profile tab */}
      {tab === 'profile' && (
        <div className="card" style={{ maxWidth: 600 }}>
          <Alert type={msg.type} message={msg.text} />
          <form onSubmit={handleProfileSave}>
            <div className="form-group">
              <label className="form-label">Specialization</label>
              <select className="form-select" required value={form.specialization}
                onChange={e => setForm({ ...form, specialization: e.target.value })}>
                <option value="">Select area</option>
                {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Bar Registration Number</label>
              <input className="form-input" required value={form.barNumber}
                onChange={e => setForm({ ...form, barNumber: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Years of Experience</label>
                <input className="form-input" type="number" min="0" required value={form.experience}
                  onChange={e => setForm({ ...form, experience: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Consultation Fee (₹)</label>
                <input className="form-input" type="number" min="0" required value={form.consultationFee}
                  onChange={e => setForm({ ...form, consultationFee: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Location / City</label>
              <input className="form-input" value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea className="form-textarea" placeholder="Describe your experience and expertise..."
                value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary">Save Profile</button>
          </form>
        </div>
      )}

      {/* Documents tab */}
      {tab === 'documents' && (
        <div className="card" style={{ maxWidth: 600 }}>
          <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Upload Verification Documents</h3>
          <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Upload your documents to Cloudinary first, then paste the URL here.
          </p>
          <Alert type={msg.type} message={msg.text} />
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <input className="form-input" placeholder="Paste Cloudinary document URL..."
              value={docUrl} onChange={e => setDocUrl(e.target.value)} />
            <button className="btn btn-primary" onClick={handleDocUpload}>Add</button>
          </div>
          {profile?.documents?.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Uploaded Documents</h4>
              {profile.documents.map((doc, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', fontSize: '0.85rem' }}>
                  <span style={{ color: '#2563eb' }}>📄 Document {i + 1}</span>
                  <a href={doc} target="_blank" rel="noreferrer" style={{ color: '#64748b', fontSize: '0.8rem' }}>View</a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
