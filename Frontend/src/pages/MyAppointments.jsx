import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { Spinner, StatusBadge, Alert, EmptyState } from '../components';

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ apptId: null, lawyerId: null, rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    API.get('/appointments/my')
      .then(r => setAppointments(r.data))
      .finally(() => setLoading(false));
  }, []);

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await API.post('/reviews', {
        lawyerId: review.lawyerId,
        appointmentId: review.apptId,
        rating: review.rating,
        comment: review.comment,
      });
      setReviewMsg('Review submitted!');
      setReview({ apptId: null, lawyerId: null, rating: 5, comment: '' });
    } catch { setReviewMsg('Failed to submit review'); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Appointments</h1>
        <p>Track all your consultations</p>
      </div>

      {appointments.length === 0 ? (
        <EmptyState icon="📅" message="No appointments yet."
          action={<Link to="/lawyers" className="btn btn-primary">Find a Lawyer</Link>} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {appointments.map(apt => (
            <div className="card" key={apt._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ fontWeight: 600 }}>{apt.lawyer?.user?.name}</h3>
                  <p style={{ color: '#2563eb', fontSize: '0.85rem', marginBottom: 6 }}>{apt.lawyer?.specialization}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#64748b', flexWrap: 'wrap' }}>
                    <span>📅 {apt.date} at {apt.time}</span>
                    <span>📱 {apt.consultationType}</span>
                  </div>
                  {apt.notes && <p style={{ marginTop: 6, fontSize: '0.85rem', color: '#475569' }}>📝 {apt.notes}</p>}
                </div>
                <StatusBadge status={apt.status} />
              </div>

              {/* Show review button for completed appointments */}
              {apt.status === 'completed' && review.apptId !== apt._id && (
                <button className="btn btn-outline btn-sm" style={{ marginTop: '0.75rem' }}
                  onClick={() => setReview({ apptId: apt._id, lawyerId: apt.lawyer._id, rating: 5, comment: '' })}>
                  ⭐ Leave Review
                </button>
              )}

              {/* Inline review form */}
              {review.apptId === apt._id && (
                <form onSubmit={submitReview} style={{ marginTop: '1rem', background: '#f8f9fc', padding: '1rem', borderRadius: 8 }}>
                  <h4 style={{ marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>Rate your experience</h4>
                  {reviewMsg && <Alert type="success" message={reviewMsg} />}
                  <div className="form-group">
                    <label className="form-label">Rating (1–5)</label>
                    <select className="form-select" value={review.rating}
                      onChange={e => setReview({ ...review, rating: Number(e.target.value) })}>
                      {[5,4,3,2,1].map(n => <option key={n} value={n}>{'⭐'.repeat(n)} ({n})</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Comment</label>
                    <textarea className="form-textarea" placeholder="Share your experience..."
                      value={review.comment} onChange={e => setReview({ ...review, comment: e.target.value })} />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="submit" className="btn btn-primary btn-sm">Submit Review</button>
                    <button type="button" className="btn btn-secondary btn-sm"
                      onClick={() => setReview({ apptId: null, lawyerId: null, rating: 5, comment: '' })}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
