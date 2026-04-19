import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Search, Bell } from 'lucide-react';
import SyncStatus from './SyncStatus';
import { useAuth } from '../context/AuthContext';

const TopBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header
      style={{
        height: '4.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        borderBottom: '1px solid hsla(var(--color-border), 0.5)',
        background: 'hsla(var(--color-surface-base), 0.8)',
        backdropFilter: 'blur(8px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
        <div style={{ position: 'relative', maxWidth: '320px', width: '100%' }}>
          <Search
            size={16}
            style={{
              position: 'absolute', left: '12px', top: '50%',
              transform: 'translateY(-50%)', color: 'hsl(var(--color-text-muted))',
            }}
          />
          <input
            type="text"
            placeholder="Search parcels…"
            style={{
              width: '100%', padding: '0.55rem 1rem 0.55rem 2.6rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid hsla(var(--color-border), 0.5)',
              background: 'hsla(var(--color-surface-elevated), 0.5)',
              fontSize: '0.875rem', outline: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <SyncStatus />

        <button
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'hsl(var(--color-text-muted))', position: 'relative',
          }}
        >
          <Bell size={20} />
          <div style={{
            position: 'absolute', top: '0px', right: '0px',
            width: '7px', height: '7px', borderRadius: '50%',
            backgroundColor: 'hsl(var(--color-accent))',
            border: '2px solid hsl(var(--color-surface-base))',
          }} />
        </button>

        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          borderLeft: '1px solid hsla(var(--color-border), 0.5)',
          paddingLeft: '1.25rem',
        }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>{user?.name ?? '—'}</div>
            <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.72rem' }}>
              {user?.role} · {user?.office}
            </div>
          </div>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-accent)))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <User size={18} color="white" />
          </div>
          <button
            id="topbar-logout-btn"
            onClick={handleLogout}
            title="Logout"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'hsl(var(--color-text-muted))', padding: '0.4rem',
              borderRadius: 'var(--radius-sm)', transition: 'all var(--transition-fast)',
            }}
            onMouseOver={e => { e.currentTarget.style.background = 'hsla(var(--color-danger),0.1)'; e.currentTarget.style.color = 'hsl(var(--color-danger))'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'hsl(var(--color-text-muted))'; }}
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
