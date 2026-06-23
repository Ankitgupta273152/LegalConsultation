import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import { Spinner, Stars, EmptyState } from '../components';

const SPECIALIZATIONS = ['Civil Law', 'Criminal Law', 'Family Law', 'Corporate Law', 'Property Law', 'Employment Law', 'Tax Law', 'Intellectual Property'];

export default function LawyersList() {
  const [searchParams] = useSearchParams();
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    specialization: searchParams.get('specialization') || '',
    location: '',
    minFee: '',
    maxFee: '',
    experience: '',
  });

  const fetchLawyers = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
      const { data } = await API.get('/lawyers', { params });
      setLawyers(data);
    } catch {
      setLawyers([]);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchLawyers(); }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchLawyers();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Find a Lawyer</h1>
        <p>Browse verified legal professionals across all practice areas</p>
      </div>

      {/* Filters */}
      <form className="filter-bar" onSubmit={handleFilter}>
        <div className="form-group">
          <label className="form-label">Specialization</label>
          <select className="form-select" value={filters.specialization}
            onChange={e => setFilters({ ...filters, specialization: e.target.value })}>
            <option value="">All Areas</option>
            {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Location</label>
          <input className="form-input" placeholder="City..." value={filters.location}
            onChange={e => setFilters({ ...filters, location: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Min Experience (yrs)</label>
          <input className="form-input" type="number" placeholder="0" value={filters.experience}
            onChange={e => setFilters({ ...filters, experience: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Fee (₹)</label>
          <input className="form-input" type="number" placeholder="Any" value={filters.maxFee}
            onChange={e => setFilters({ ...filters, maxFee: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading ? <Spinner /> : lawyers.length === 0 ? (
        <EmptyState icon="👨‍⚖️" message="No lawyers found. Try different filters." />
      ) : (
        <>
          <p style={{ color: '#64748b', marginBottom: '1rem', fontSize: '0.9rem' }}>{lawyers.length} lawyers found</p>
          <div className="grid-2">
            {lawyers.map(lawyer => (
              <div className="card lawyer-card" key={lawyer._id}>
                <div className="lawyer-card-header">
                  <div className="lawyer-avatar">{lawyer.user?.name?.charAt(0) || 'L'}</div>
                  <div style={{ flex: 1 }}>
                    <div className="lawyer-name">{lawyer.user?.name}</div>
                    <div className="lawyer-spec">{lawyer.specialization}</div>
                    <Stars rating={lawyer.ratings || 0} />
                  </div>
                </div>
                <div className="lawyer-meta">
                  <span>📍 {lawyer.location || 'Remote'}</span>
                  <span>⏱️ {lawyer.experience} yrs exp</span>
                  <span>💰 ₹{lawyer.consultationFee}/session</span>
                  {lawyer.totalReviews > 0 && <span>💬 {lawyer.totalReviews} reviews</span>}
                </div>
                {lawyer.bio && <p style={{ fontSize: '0.85rem', color: '#64748b', lineClamp: 2 }}>{lawyer.bio.slice(0, 100)}...</p>}
                <Link to={`/lawyers/${lawyer._id}`} className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>
                  View Profile & Book
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
