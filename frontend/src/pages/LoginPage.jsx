import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Compass, KeyRound, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ showToast }) {
  const { login, forgotPassword } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetMsg, setResetMsg] = useState('');
  const [resetErr, setResetErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      showToast(`Welcome back, ${user.fullName}!`);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setResetErr('');
    setResetMsg('');
    if (!resetEmail.trim() || newPassword.length < 6) {
      setResetErr('Enter your registered email and a new password (min 6 characters).');
      return;
    }
    try {
      const res = await forgotPassword(resetEmail, newPassword);
      setResetMsg(res.message);
      setNewPassword('');
    } catch (err) {
      setResetErr(err.message || 'Unable to reset password.');
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <section className="section" style={{ minHeight: '78vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="info-panel" style={{ padding: 32 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <span className="brand-icon" style={{ margin: '0 auto 12px' }}>
              <Compass size={22} />
            </span>
            <h1 style={{ fontSize: '1.65rem' }}>Traveler &amp; Admin Login</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
              Sign in to manage bookings, saved destinations, reviews, or the admin portal.
            </p>
          </div>

          <div style={{ background: 'var(--gradient-soft)', padding: 12, borderRadius: 12, marginBottom: 18, fontSize: '0.82rem' }}>
            <strong style={{ display: 'block', marginBottom: 6, color: 'var(--green-dark)' }}>
              Quick College Demo Accounts:
            </strong>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => fillDemo('aarav@india.in', 'password123')}>
                Tourist Demo
              </button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => fillDemo('admin@smartlocal.in', 'admin123')}>
                Admin Demo
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input type="email" className="form-control" placeholder="aarav@india.in" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Password *</label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  style={{ background: 'none', border: 'none', color: 'var(--blue-primary)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', marginBottom: 6 }}
                >
                  Forgot Password?
                </button>
              </div>
              <input type="password" className="form-control" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            {error && <div className="form-error" style={{ marginBottom: 14 }}>{error}</div>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              <LogIn size={17} /> {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            New to Smart Local?{' '}
            <Link to="/register" style={{ color: 'var(--blue-primary)', fontWeight: 700 }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {forgotOpen && (
        <div className="modal-backdrop" onClick={() => setForgotOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 440 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <KeyRound size={18} color="#059669" /> Reset Password
              </h3>
              <button type="button" onClick={() => setForgotOpen(false)} style={{ background: 'var(--bg-page)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleForgotSubmit}>
              <div className="form-group">
                <label className="form-label">Registered Email *</label>
                <input type="email" className="form-control" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">New Password (min 6 chars) *</label>
                <input type="password" className="form-control" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" />
              </div>
              {resetErr && <div className="form-error" style={{ marginBottom: 10 }}>{resetErr}</div>}
              {resetMsg && <div style={{ color: 'var(--green-dark)', fontWeight: 600, fontSize: '0.86rem', marginBottom: 10 }}>{resetMsg}</div>}
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
