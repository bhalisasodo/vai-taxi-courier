import React, { useState, useMemo } from 'react';
import { useParcels } from '../context/ParcelContext';
import { useAuth } from '../context/AuthContext';
import { formatZAR, STATUS_COLORS, PARCEL_STATUSES } from '../utils/pricing';
import { Search, Filter, RefreshCw, Package, Printer } from 'lucide-react';
import ReceiptModal from '../components/ReceiptModal';

const StatusBadge = ({ status }) => {
  const color = STATUS_COLORS[status] || 'primary';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
      padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '700',
      background: `hsla(var(--color-${color}),0.12)`,
      color: `hsl(var(--color-${color}))`,
      border: `1px solid hsla(var(--color-${color}),0.25)`,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: `hsl(var(--color-${color}))` }} />
      {status}
    </span>
  );
};

const WaybillsPage = () => {
  const { parcels, loading, changeStatus, refresh } = useParcels();
  const { isManager } = useAuth();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [updating, setUpdating] = useState(null);
  const [printParcel, setPrintParcel] = useState(null); // parcel to show in receipt modal

  const filtered = useMemo(() => {
    let list = parcels;
    if (statusFilter !== 'All') list = list.filter(p => p.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.trackingNumber.toLowerCase().includes(q) ||
        p.senderName.toLowerCase().includes(q)     ||
        p.recipientName.toLowerCase().includes(q)
      );
    }
    return list;
  }, [parcels, search, statusFilter]);

  const handleStatusChange = async (trackingNumber, newStatus) => {
    setUpdating(trackingNumber);
    try {
      await changeStatus(trackingNumber, newStatus);
    } finally {
      setUpdating(null);
    }
  };

  const statusOptions = ['All', ...Object.values(PARCEL_STATUSES)];

  const nextStatuses = {
    Logged:      [PARCEL_STATUSES.DISPATCHED, PARCEL_STATUSES.CANCELLED],
    Dispatched:  [PARCEL_STATUSES.IN_TRANSIT],
    'In Transit': [PARCEL_STATUSES.ARRIVED],
    Arrived:     [PARCEL_STATUSES.COLLECTED],
    Collected:   [],
    Cancelled:   [],
  };

  return (
    <div className="animate-fade-slide">
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.2rem' }}>Waybills</h1>
          <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.875rem' }}>
            {parcels.length} total parcel{parcels.length !== 1 ? 's' : ''} · {filtered.length} shown
          </p>
        </div>
        <button
          id="waybills-refresh-btn"
          onClick={refresh}
          style={{ background: 'none', border: '1px solid hsla(var(--color-border),0.5)', borderRadius: 'var(--radius-md)', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', color: 'hsl(var(--color-text-muted))' }}
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--color-text-muted))' }} />
          <input
            id="waybills-search"
            type="text"
            placeholder="Search by tracking #, sender, or recipient…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '2.5rem', padding: '0.65rem 1rem 0.65rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid hsla(var(--color-border),0.5)', background: 'hsla(var(--color-surface-elevated),0.4)', fontSize: '0.9rem', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={15} style={{ color: 'hsl(var(--color-text-muted))' }} />
          <select
            id="waybills-status-filter"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: '0.65rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid hsla(var(--color-border),0.5)', background: 'hsla(var(--color-surface-elevated),0.4)', fontSize: '0.9rem', cursor: 'pointer', outline: 'none' }}
          >
            {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'hsl(var(--color-text-muted))' }}>Loading parcels…</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Package size={40} style={{ opacity: 0.3 }} />
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '0.4rem' }}>No parcels found</h3>
              <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.875rem' }}>Try adjusting your search or filter.</p>
            </div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.865rem' }}>
              <thead>
                <tr style={{ background: 'hsla(var(--color-surface-elevated),0.5)', borderBottom: '1px solid hsla(var(--color-border),0.5)' }}>
                  {['Tracking #', 'Sender', 'Recipient', 'Destination', 'Wt.', 'Price', 'Status', 'Logged', 'Receipt', isManager ? 'Action' : null]
                    .filter(Boolean)
                    .map(h => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: '700', color: 'hsl(var(--color-text-muted))', whiteSpace: 'nowrap', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr
                    key={p.trackingNumber}
                    style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid hsla(var(--color-border),0.3)' : 'none',
                      opacity: updating === p.trackingNumber ? 0.5 : 1,
                      transition: 'opacity var(--transition-fast), background var(--transition-fast)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'hsla(var(--color-surface-elevated),0.4)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: 'hsl(var(--color-primary))', fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{p.trackingNumber}</td>
                    <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>
                      <div style={{ fontWeight: '600' }}>{p.senderName}</div>
                      <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.78rem' }}>{p.senderPhone}</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>
                      <div style={{ fontWeight: '600' }}>{p.recipientName}</div>
                      <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.78rem' }}>{p.recipientPhone}</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ textTransform: 'capitalize' }}>{p.destination}</div>
                      <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.78rem' }}>{p.destinationOffice}</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>{p.weightKg} kg</td>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', whiteSpace: 'nowrap' }}>{formatZAR(p.price)}</td>
                    <td style={{ padding: '0.85rem 1rem' }}><StatusBadge status={p.status} /></td>
                    <td style={{ padding: '0.85rem 1rem', color: 'hsl(var(--color-text-muted))', whiteSpace: 'nowrap', fontSize: '0.79rem' }}>
                      <div>{new Date(p.createdAt).toLocaleDateString('en-ZA')}</div>
                      <div>{new Date(p.createdAt).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    {/* Reprint button — always visible */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <button
                        title="Print receipt"
                        onClick={() => setPrintParcel(p)}
                        style={{
                          background: 'hsla(var(--color-primary),0.1)',
                          border: '1px solid hsla(var(--color-primary),0.25)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.3rem 0.55rem',
                          cursor: 'pointer',
                          color: 'hsl(var(--color-primary))',
                          display: 'inline-flex', alignItems: 'center',
                          transition: 'all var(--transition-fast)',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'hsla(var(--color-primary),0.2)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'hsla(var(--color-primary),0.1)'; }}
                      >
                        <Printer size={14} />
                      </button>
                    </td>
                    {isManager && (
                      <td style={{ padding: '0.85rem 1rem' }}>
                        {(nextStatuses[p.status] || []).length > 0 ? (
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {(nextStatuses[p.status] || []).map(ns => (
                              <button
                                key={ns}
                                onClick={() => handleStatusChange(p.trackingNumber, ns)}
                                disabled={updating === p.trackingNumber}
                                style={{
                                  padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-sm)', fontSize: '0.72rem', fontWeight: '700',
                                  cursor: 'pointer', border: `1px solid hsla(var(--color-${STATUS_COLORS[ns] || 'primary'}),0.4)`,
                                  background: `hsla(var(--color-${STATUS_COLORS[ns] || 'primary'}),0.1)`,
                                  color: `hsl(var(--color-${STATUS_COLORS[ns] || 'primary'}))`,
                                  transition: 'all var(--transition-fast)', whiteSpace: 'nowrap',
                                }}
                              >
                                → {ns}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.78rem' }}>—</span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Receipt reprint modal */}
      {printParcel && (
        <ReceiptModal parcel={printParcel} onClose={() => setPrintParcel(null)} />
      )}
    </div>
  );
};

export default WaybillsPage;
