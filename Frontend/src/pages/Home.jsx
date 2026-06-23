import { Link } from 'react-router-dom';

const DOMAINS = [
  { icon: '🏛️', name: 'Civil Law' },
  { icon: '⚖️', name: 'Criminal Law' },
  { icon: '👨‍👩‍👧', name: 'Family Law' },
  { icon: '🏢', name: 'Corporate Law' },
  { icon: '🏠', name: 'Property Law' },
  { icon: '💼', name: 'Employment Law' },
];

const FEATURES = [
  { icon: '🔍', title: 'Find Verified Lawyers', desc: 'Browse lawyers by specialization, experience, and location.' },
  { icon: '📅', title: 'Easy Booking', desc: 'Book appointments in minutes. No phone calls needed.' },
  { icon: '💬', title: 'Online Consultations', desc: 'Connect via audio, video, or chat from anywhere.' },
  { icon: '⭐', title: 'Transparent Reviews', desc: 'See real ratings and reviews from verified clients.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <h1>Legal Help, <span>Made Simple</span></h1>
        <p>Connect with verified lawyers across India. Book consultations online, anytime, from anywhere.</p>
        <div className="hero-actions">
          <Link to="/lawyers" className="btn btn-lg" style={{ background: '#d4a017', color: '#fff' }}>Find a Lawyer</Link>
          <Link to="/register" className="btn btn-lg btn-outline" style={{ borderColor: 'rgba(255,255,255,0.6)', color: '#fff' }}>Join as Lawyer</Link>
        </div>
      </section>

      {/* Legal Domains */}
      <section style={{ padding: '4rem 2rem', background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="section-title">Practice Areas</h2>
            <p className="section-sub">Expert lawyers across all legal domains</p>
          </div>
          <div className="grid-3">
            {DOMAINS.map(d => (
              <Link to={`/lawyers?specialization=${d.name}`} key={d.name}
                style={{ textDecoration: 'none' }}>
                <div className="card" style={{ textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <span style={{ fontSize: '2.5rem' }}>{d.icon}</span>
                  <span style={{ fontWeight: 600 }}>{d.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '4rem 2rem', background: '#f8f9fc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="section-title">Why LegalConnect?</h2>
          </div>
          <div className="grid-2">
            {FEATURES.map(f => (
              <div className="card" key={f.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem' }}>{f.icon}</span>
                <div>
                  <h3 style={{ fontWeight: 600, marginBottom: '0.4rem' }}>{f.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1a3a5c', color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '2rem', fontSize: '0.875rem' }}>
        <p>© 2024 LegalConnect. Connecting clients with verified legal professionals.</p>
      </footer>
    </div>
  );
}
