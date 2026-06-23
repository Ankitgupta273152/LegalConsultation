import { useState, useEffect } from 'react';
import API from '../utils/api';
import { Spinner, Alert, EmptyState } from '../components';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [pendingLawyers, setPendingLawyers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, p, u] = await Promise.all([
          API.get('/admin/stats'),
          API.get('/admin/pending-lawyers'),
          API.get('/admin/users'),
        ]);
        setStats(s.data); setPendingLawyers(p.data); setUsers(u.data);
      } finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const verifyLawyer = async (id, isVerified) => {
    try {
      await API.put(`/admin/verify-lawyer/${id}`, { isVerified });
      setPendingLawyers(prev => prev.filter(l => l._id !== id));
      setStats(prev => ({ ...prev, pendingVerifications: prev.pendingVerifications - 1, totalLawyers: isVerified ? prev.totalLawyers + 1 : prev.totalLawyers }));
      setMsg(`Lawyer ${isVerified ? 'verified' : 'rejected'} successfully`);
    } catch { setMsg('Action failed'); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Platform overview and management</p>
      </div>
      {msg && <Alert type="success" message={msg} />}

      {/* Stats */}
      {stats && (
        <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
          {[
            { label: 'Total Users', value: stats.totalUsers, icon: '👥' },
            { label: 'Verified Lawyers', value: stats.totalLawyers, icon: '⚖️' },
            { label: 'Pending Verifications', value: stats.pendingVerifications, icon: '⏳' },
            { label: 'Total Consultations', value: stats.totalAppointments, icon: '📅' },
          ].map(s => (
            <div className="card stat-card" key={s.label}>
              <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
              <div className="stat-number">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        {['overview', 'verify-lawyers', 'users'].map(t => (
          <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
            {t === 'verify-lawyers' && pendingLawyers.length > 0 && (
              <span className="badge badge-red" style={{ marginLeft: 6 }}>{pendingLawyers.length}</span>
            )}
          </div>
        ))}
      </div>

      {/* Pending Verifications */}
      {tab === 'verify-lawyers' && (
        pendingLawyers.length === 0 ? <EmptyState icon="✅" message="All lawyers are verified!" /> :
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {pendingLawyers.map(lawyer => (
            <div className="card" key={lawyer._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontWeight: 600 }}>{lawyer.user?.name}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{lawyer.user?.email}</p>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: 6, flexWrap: 'wrap', fontSize: '0.85rem', color: '#475569' }}>
                    <span>⚖️ {lawyer.specialization}</span>
                    <span>🪪 Bar: {lawyer.barNumber}</span>
                    <span>⏱️ {lawyer.experience} yrs</span>
                    <span>💰 ₹{lawyer.consultationFee}</span>
                  </div>
                  {lawyer.documents?.length > 0 && (
                    <div style={{ marginTop: 6 }}>
                      {lawyer.documents.map((doc, i) => (
                        <a key={i} href={doc} target="_blank" rel="noreferrer"
                          style={{ color: '#2563eb', fontSize: '0.82rem', marginRight: 8 }}>📄 Doc {i+1}</a>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-success btn-sm" onClick={() => verifyLawyer(lawyer._id, true)}>✓ Verify</button>
                  <button className="btn btn-danger btn-sm" onClick={() => verifyLawyer(lawyer._id, false)}>✗ Reject</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Users list */}
      {tab === 'users' && (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Role</th><th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={`badge badge-${u.role === 'admin' ? 'red' : u.role === 'lawyer' ? 'blue' : 'green'}`}>{u.role}</span></td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'overview' && (
        <div className="card">
          <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Platform Summary</h3>
          <p style={{ color: '#64748b' }}>Use the tabs above to manage pending lawyer verifications and view all registered users.</p>
          {pendingLawyers.length > 0 && (
            <div className="alert alert-info" style={{ marginTop: '1rem' }}>
              🔔 {pendingLawyers.length} lawyer(s) are waiting for verification.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
