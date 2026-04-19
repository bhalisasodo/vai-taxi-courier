import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, AlertCircle, Loader } from 'lucide-react';

const LoginPage = () => {
  const [staffId, setStaffId] = useState('');
  const [password, setPassword] = useState('');
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(staffId, password);
    if (ok) navigate('/dashboard', { replace: true });
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, hsl(226,71%,12%) 0%, hsl(222,47%,11%) 50%, hsl(280,40%,12%) 100%)',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-120px', right: '-80px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(226,71%,40%,0.25) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', left: '-60px',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(280,80%,55%,0.2) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="glass-panel animate-fade-slide" style={{
        width: '100%', maxWidth: '420px', padding: '2.5rem',
        background: 'hsla(217,33%,17%,0.7)',
        border: '1px solid hsla(226,71%,60%,0.15)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, hsl(226,71%,40%), hsl(280,80%,55%))',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px -5px hsla(226,71%,40%,0.5)',
            marginBottom: '1.25rem',
          }}>
            <Package size={28} color="white" />
          </div>
          <h1 style={{
            fontSize: '1.9rem', fontWeight: '800', marginBottom: '0.4rem',
            background: 'linear-gradient(135deg, hsl(226,71%,70%), hsl(280,80%,75%))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Vai PMS</h1>
          <p style={{ color: 'hsl(215,20%,55%)', fontSize: '0.875rem' }}>
            Parcel Management System — Staff Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'hsl(215,20%,65%)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Staff ID
            </label>
            <input
              id="login-staff-id"
              type="text"
              value={staffId}
              onChange={e => setStaffId(e.target.value)}
              placeholder="e.g. STF-001"
              required
              autoFocus
              style={{
                padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)',
                border: `1px solid hsla(226,71%,60%,${error ? '0.6' : '0.2'})`,
                background: 'hsla(222,47%,11%,0.5)', color: 'hsl(210,40%,96%)',
                fontSize: '1rem', outline: 'none', transition: 'border-color var(--transition-fast)',
              }}
              onFocus={e => e.target.style.borderColor = 'hsla(226,71%,60%,0.6)'}
              onBlur={e => e.target.style.borderColor = `hsla(226,71%,60%,${error ? '0.6' : '0.2'})`}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'hsl(215,20%,65%)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)',
                border: `1px solid hsla(226,71%,60%,${error ? '0.6' : '0.2'})`,
                background: 'hsla(222,47%,11%,0.5)', color: 'hsl(210,40%,96%)',
                fontSize: '1rem', outline: 'none', transition: 'border-color var(--transition-fast)',
              }}
              onFocus={e => e.target.style.borderColor = 'hsla(226,71%,60%,0.6)'}
              onBlur={e => e.target.style.borderColor = `hsla(226,71%,60%,${error ? '0.6' : '0.2'})`}
            />
          </div>

          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
              background: 'hsla(348,83%,47%,0.1)', border: '1px solid hsla(348,83%,47%,0.3)',
              color: 'hsl(348,83%,70%)', fontSize: '0.875rem',
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              {error}
            </div>
          )}

          <button
            id="login-submit"
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              padding: '0.9rem', marginTop: '0.5rem', width: '100%',
              fontSize: '1rem', fontWeight: '600', gap: '0.6rem',
              opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? <><Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> Signing in…</> : 'Sign In to PMS'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.78rem', color: 'hsl(215,20%,45%)' }}>
          Pilot credentials: STF-001 / vai123 &nbsp;·&nbsp; STF-002 / vai123
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default LoginPage;
