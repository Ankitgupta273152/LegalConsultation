import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Loading Spinner
export const Spinner = ({ text = 'Loading...' }) => (
  <div className="loading-center">
    <div className="spinner" />
    <p>{text}</p>
  </div>
);

// Alert message
export const Alert = ({ type = 'error', message }) => {
  if (!message) return null;
  return <div className={`alert alert-${type}`}>{message}</div>;
};

// Star rating display
export const Stars = ({ rating }) => {
  const stars = Math.round(rating);
  return (
    <span className="stars">
      {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
      <span style={{ color: '#64748b', fontSize: '0.8rem', marginLeft: 4 }}>({rating})</span>
    </span>
  );
};

// Status badge
export const StatusBadge = ({ status }) => {
  const map = { pending: 'yellow', accepted: 'green', rejected: 'red', completed: 'blue' };
  return <span className={`badge badge-${map[status] || 'gray'}`}>{status}</span>;
};

// Navbar
export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">⚖️ Legal<span>Connect</span></Link>
      <div className="navbar-links">
        <Link to="/lawyers">Find Lawyers</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-outline btn-sm">Sign Up</Link>
          </>
        ) : (
          <>
            {user.role === 'user' && <Link to="/my-appointments">My Appointments</Link>}
            {user.role === 'lawyer' && <Link to="/lawyer-dashboard">Dashboard</Link>}
            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

// Protected Route wrapper
export const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <Spinner />;
  if (!user) { navigate('/login'); return null; }
  if (roles && !roles.includes(user.role)) { navigate('/'); return null; }

  return children;
};

// Empty state
export const EmptyState = ({ icon = '📭', message = 'Nothing found', action }) => (
  <div className="empty-state">
    <div className="icon">{icon}</div>
    <p>{message}</p>
    {action}
  </div>
);
