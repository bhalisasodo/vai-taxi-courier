import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useParcels } from '../context/ParcelContext';
import { formatZAR, STATUS_COLORS } from '../utils/pricing';
import { PackagePlus, Truck, Inbox, DollarSign, Clock, ChevronRight } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color, onClick }) => (
  <div
    className="glass-panel"
    onClick={onClick}
    style={{
      padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
    }}
    onMouseEnter={e => { if (onClick) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg), var(--shadow-glow)'; } }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
  >
    <div style={{
      width: '52px', height: '52px', borderRadius: 'var(--radius-md)',
      background: `hsla(var(--color-${color}), 0.12)`,
      border: `1px solid hsla(var(--color-${color}), 0.2)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <Icon size={22} style={{ color: `hsl(var(--color-${color}))` }} />
    </div>
    <div>
      <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.8rem', fontWeight: '500', marginBottom: '0.25rem' }}>{label}</div>
      <div style={{ fontSize: '1.6rem', fontWeight: '800', lineHeight: 1 }}>{value}</div>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const color = STATUS_COLORS[status] || 'primary';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
      padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '600',
      background: `hsla(var(--color-${color}), 0.12)`,
      color: `hsl(var(--color-${color}))`,
      border: `1px solid hsla(var(--color-${color}), 0.25)`,
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: `hsl(var(--color-${color}))` }} />
      {status}
    </span>
  );
};

const DashboardPage = () => {
  const { user } = useAuth();
  const { parcels, stats, loading } = useParcels();
  const navigate = useNavigate();

  const recentParcels = parcels.slice(0, 8);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="animate-fade-slide">
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.3rem' }}>
            {greeting()},{' '}
            <span style={{
              background: 'linear-gradient(135deg, hsl(var(--color-primary-light)), hsl(var(--color-accent)))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>{user?.name?.split(' ')[0]}</span> 👋
          </h1>
          <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.9rem' }}>
            {user?.office} · {new Date().toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          id="dashboard-log-parcel-btn"
          className="btn btn-primary"
          onClick={() => navigate('/new-parcel')}
          style={{ gap: '0.5rem', padding: '0.7rem 1.4rem' }}
        >
          <PackagePlus size={18} /> Log New Parcel
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        <StatCard label="Logged Today"          value={loading ? '…' : stats.totalToday}                       icon={PackagePlus}   color="primary" onClick={() => navigate('/waybills')} />
        <StatCard label="Outbound Parcels"      value={loading ? '…' : stats.outbound}                         icon={Truck}         color="accent"  onClick={() => navigate('/dispatch')} />
        <StatCard label="Awaiting Collection"   value={loading ? '…' : stats.awaitingCollection}               icon={Inbox}         color="success" onClick={() => navigate('/waybills')} />
        <StatCard label="Revenue Today"         value={loading ? '…' : formatZAR(stats.revenueToday)}          icon={DollarSign}    color="warning" />
      </div>

      {/* Recent Activity */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={18} style={{ color: 'hsl(var(--color-primary))' }} /> Recent Activity
          </h2>
          <button
            onClick={() => navigate('/waybills')}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.25rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'hsl(var(--color-primary))', fontSize: '0.85rem', fontWeight: '600',
            }}
          >
            View All <ChevronRight size={16} />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'hsl(var(--color-text-muted))' }}>Loading…</div>
        ) : recentParcels.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ fontSize: '3rem', opacity: 0.35 }}>📦</div>
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '0.4rem' }}>No parcels yet</h3>
              <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.875rem' }}>Start by logging the first parcel of the day.</p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/new-parcel')}>
              <PackagePlus size={16} /> Log First Parcel
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid hsla(var(--color-border),0.5)' }}>
                  {['Tracking #', 'Sender', 'Recipient', 'Destination', 'Weight', 'Price', 'Status', 'Logged'].map(h => (
                    <th key={h} style={{ padding: '0.6rem 0.75rem', textAlign: 'left', fontWeight: '600', color: 'hsl(var(--color-text-muted))', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentParcels.map((p, i) => (
                  <tr
                    key={p.trackingNumber}
                    onClick={() => navigate('/waybills')}
                    style={{
                      borderBottom: i < recentParcels.length - 1 ? '1px solid hsla(var(--color-border),0.3)' : 'none',
                      cursor: 'pointer', transition: 'background var(--transition-fast)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'hsla(var(--color-surface-elevated),0.5)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '0.75rem', fontWeight: '700', color: 'hsl(var(--color-primary))', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{p.trackingNumber}</td>
                    <td style={{ padding: '0.75rem', whiteSpace: 'nowrap' }}>{p.senderName}</td>
                    <td style={{ padding: '0.75rem', whiteSpace: 'nowrap' }}>{p.recipientName}</td>
                    <td style={{ padding: '0.75rem', textTransform: 'capitalize' }}>{p.destination}</td>
                    <td style={{ padding: '0.75rem', whiteSpace: 'nowrap' }}>{p.weightKg} kg</td>
                    <td style={{ padding: '0.75rem', fontWeight: '600', whiteSpace: 'nowrap' }}>{formatZAR(p.price)}</td>
                    <td style={{ padding: '0.75rem' }}><StatusBadge status={p.status} /></td>
                    <td style={{ padding: '0.75rem', color: 'hsl(var(--color-text-muted))', whiteSpace: 'nowrap' }}>
                      {new Date(p.createdAt).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
