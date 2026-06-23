import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { Spinner, Stars, Alert } from '../components';
import { useAuth } from '../context/AuthContext';

export default function LawyerDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lawyer, setLawyer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ date: '', time: '', consultationType: 'video', notes: '' });
  const [bookLoading, setBookLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [l, r] = await Promise.all([API.get(`/lawyers/${id}`), API.get(`/reviews/${id}`)]);
        setLawyer(l.data); setReviews(r.data);
      } catch { } finally { setLoading(false); }
    };
    fetchData();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setBookLoading(true); setMessage({ type: '', text: '' });
    try {
      await API.post('/appointments', { lawyerId: id, ...booking });
      setMessage({ type: 'success', text: 'Appointment booked! The lawyer will confirm shortly.' });
      setBooking({ date: '', time: '', consultationType: 'video', notes: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Booking failed' });
    } finally { setBookLoading(false); }
  };

  if (loading) return <Spinner />;
  if (!lawyer) return <div className="page"><p>Lawyer not found.</p></div>;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="page">
      {/* Profile header */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div className="lawyer-avatar" style={{ width: 80, height: 80, fontSize: '2rem' }}>
            {lawyer.user?.name?.charAt(0)}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>{lawyer.user?.name}</h1>
            <p style={{ color: '#2563eb', fontWeight: 500, marginBottom: 8 }}>{lawyer.specialization}</p>
            <div className="lawyer-meta" style={{ marginBottom: 8 }}>
              <span>📍 {lawyer.location || 'Remote'}</span>
              <span>⏱️ {lawyer.experience} years experience</span>
              <span>🪪 Bar No: {lawyer.barNumber}</span>
            </div>
            <Stars rating={lawyer.ratings || 0} />
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a3a5c' }}>₹{lawyer.consultationFee}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>per session</div>
            <span className="badge badge-green" style={{ marginTop: 8 }}>✓ Verified</span>
          </div>
        </div>
        {lawyer.bio && <p style={{ marginTop: '1rem', color: '#475569', lineHeight: 1.7 }}>{lawyer.bio}</p>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Reviews */}
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Client Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <div className="card"><p style={{ color: '#64748b', textAlign: 'center' }}>No reviews yet. Be the first!</p></div>
          ) : reviews.map(r => (
            <div className="card" key={r._id} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>{r.user?.name}</strong>
                <Stars rating={r.rating} />
              </div>
              <p style={{ color: '#475569', fontSize: '0.9rem' }}>{r.comment}</p>
              <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: 4 }}>
                {new Date(r.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>

        {/* Booking form */}
        <div className="card" style={{ position: 'sticky', top: 80 }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>📅 Book Consultation</h2>
          {message.text && <Alert type={message.type} message={message.text} />}
          <form onSubmit={handleBook}>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" required min={today}
                value={booking.date} onChange={e => setBooking({ ...booking, date: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input className="form-input" type="time" required
                value={booking.time} onChange={e => setBooking({ ...booking, time: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Consultation Type</label>
              <select className="form-select" value={booking.consultationType}
                onChange={e => setBooking({ ...booking, consultationType: e.target.value })}>
                <option value="video">📹 Video Call</option>
                <option value="audio">📞 Audio Call</option>
                <option value="chat">💬 Chat</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Brief description of your issue</label>
              <textarea className="form-textarea" placeholder="Describe your legal issue briefly..."
                value={booking.notes} onChange={e => setBooking({ ...booking, notes: e.target.value })} />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={bookLoading}>
              {bookLoading ? 'Booking...' : `Book Now — ₹${lawyer.consultationFee}`}
            </button>
            {!user && <p style={{ fontSize: '0.8rem', color: '#64748b', textAlign: 'center', marginTop: 8 }}>
              You'll be asked to login before booking
            </p>}
          </form>
        </div>
      </div>
    </div>
  );
}
