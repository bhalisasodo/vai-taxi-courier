import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useParcels } from '../context/ParcelContext';
import { calculatePrice, formatZAR, DESTINATION_OPTIONS } from '../utils/pricing';
import { PackagePlus, CheckCircle, Loader, Printer, ArrowLeft } from 'lucide-react';
import ReceiptModal from '../components/ReceiptModal';

const OFFICES = [
  'Cape Town Rank', 'Durban Rank', 'Johannesburg Rank',
  'Pretoria Rank', 'Port Elizabeth Rank', 'Bloemfontein Rank',
];

const Field = ({ label, children, required }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
    <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'hsl(var(--color-text-muted))', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
      {label}{required && <span style={{ color: 'hsl(var(--color-danger))' }}> *</span>}
    </label>
    {children}
  </div>
);

const inputStyle = {
  padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
  border: '1px solid hsla(var(--color-border),0.6)',
  background: 'hsla(var(--color-surface-elevated),0.4)',
  color: 'hsl(var(--color-text-main))', fontSize: '0.95rem', outline: 'none',
  transition: 'border-color var(--transition-fast)',
  width: '100%',
};

const EMPTY_FORM = {
  senderName: '', senderPhone: '',
  recipientName: '', recipientPhone: '',
  destination: 'local', destinationOffice: '',
  weightKg: '', description: '', notes: '',
};

const NewParcelPage = () => {
  const { user } = useAuth();
  const { logParcel } = useParcels();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null); // { parcel }
  const [errors, setErrors] = useState({});

  const pricing = calculatePrice(parseFloat(form.weightKg) || 0, form.destination);

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors(er => ({ ...er, [field]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.senderName.trim())   e.senderName   = 'Required';
    if (!form.senderPhone.trim())  e.senderPhone  = 'Required';
    if (!form.recipientName.trim()) e.recipientName = 'Required';
    if (!form.recipientPhone.trim()) e.recipientPhone = 'Required';
    if (!form.destinationOffice)   e.destinationOffice = 'Select destination office';
    if (!form.weightKg || parseFloat(form.weightKg) <= 0) e.weightKg = 'Enter a valid weight';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      const parcel = await logParcel(form, user);
      setSuccess({ parcel });
    } catch (err) {
      alert('Error saving parcel: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAnother = () => { setSuccess(null); setForm(EMPTY_FORM); setErrors({}); };

  const [showReceipt, setShowReceipt] = useState(false);

  if (success) {
    const { parcel } = success;
    return (
      <div className="animate-fade-slide" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 1.5rem',
            background: 'hsla(var(--color-success),0.15)', border: '2px solid hsla(var(--color-success),0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckCircle size={32} style={{ color: 'hsl(var(--color-success))' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Parcel Logged!</h2>
          <p style={{ color: 'hsl(var(--color-text-muted))', marginBottom: '2rem', fontSize: '0.9rem' }}>
            The parcel has been saved locally and will sync when online.
          </p>

          <div style={{
            background: 'hsla(var(--color-surface-elevated),0.5)', borderRadius: 'var(--radius-md)',
            padding: '1.5rem', marginBottom: '2rem', textAlign: 'left',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
              {[
                ['Tracking #', parcel.trackingNumber],
                ['Price',      formatZAR(parcel.price)],
                ['From',       parcel.senderName],
                ['To',         parcel.recipientName],
                ['Weight',     `${parcel.weightKg} kg`],
                ['Destination', parcel.destination],
                ['Office',     parcel.destinationOffice],
                ['Logged by',  parcel.loggedBy],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{k}</div>
                  <div style={{ fontWeight: '600', wordBreak: 'break-all' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              id="new-parcel-print-btn"
              className="btn btn-primary"
              onClick={() => setShowReceipt(true)}
              style={{ gap: '0.5rem' }}
            >
              <Printer size={16} /> Print Receipt
            </button>
            <button className="btn btn-primary" onClick={handleAnother} style={{ gap: '0.5rem', background: 'linear-gradient(135deg,hsl(var(--color-success)),hsl(142,71%,55%))' }}>
              <PackagePlus size={16} /> Log Another
            </button>
            <button
              className="btn"
              onClick={() => navigate('/waybills')}
              style={{
                background: 'hsla(var(--color-surface-elevated),0.6)',
                border: '1px solid hsla(var(--color-border),0.5)',
                gap: '0.5rem', color: 'hsl(var(--color-text-main))',
              }}
            >
              View Waybills
            </button>
          </div>
        </div>
      </div>

      {showReceipt && (
        <ReceiptModal parcel={success.parcel} onClose={() => setShowReceipt(false)} />
      )}
    );
  }

  return (
    <div className="animate-fade-slide">
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--color-text-muted))', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.875rem' }}
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.2rem' }}>Log New Parcel</h1>
          <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.875rem' }}>{user?.office} · {user?.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 280px', gap: '1.5rem', alignItems: 'start' }}>

          {/* Left — Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Sender */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: '700', marginBottom: '1.25rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                📤 Sender Details
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <Field label="Full Name" required>
                  <input id="sender-name" style={{ ...inputStyle, borderColor: errors.senderName ? 'hsl(var(--color-danger))' : undefined }} value={form.senderName} onChange={set('senderName')} placeholder="e.g. Thabo Nkosi" />
                  {errors.senderName && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.senderName}</span>}
                </Field>
                <Field label="Phone Number" required>
                  <input id="sender-phone" style={{ ...inputStyle, borderColor: errors.senderPhone ? 'hsl(var(--color-danger))' : undefined }} value={form.senderPhone} onChange={set('senderPhone')} placeholder="0XX XXX XXXX" type="tel" />
                  {errors.senderPhone && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.senderPhone}</span>}
                </Field>
              </div>
            </div>

            {/* Recipient */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: '700', marginBottom: '1.25rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                📥 Recipient Details
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <Field label="Full Name" required>
                  <input id="recipient-name" style={{ ...inputStyle, borderColor: errors.recipientName ? 'hsl(var(--color-danger))' : undefined }} value={form.recipientName} onChange={set('recipientName')} placeholder="e.g. Lindiwe Dube" />
                  {errors.recipientName && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.recipientName}</span>}
                </Field>
                <Field label="Phone Number" required>
                  <input id="recipient-phone" style={{ ...inputStyle, borderColor: errors.recipientPhone ? 'hsl(var(--color-danger))' : undefined }} value={form.recipientPhone} onChange={set('recipientPhone')} placeholder="0XX XXX XXXX" type="tel" />
                  {errors.recipientPhone && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.recipientPhone}</span>}
                </Field>
              </div>
            </div>

            {/* Shipment Details */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: '700', marginBottom: '1.25rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                📦 Shipment Details
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <Field label="Weight (kg)" required>
                  <input
                    id="parcel-weight"
                    type="number" min="0.1" step="0.1"
                    style={{ ...inputStyle, borderColor: errors.weightKg ? 'hsl(var(--color-danger))' : undefined }}
                    value={form.weightKg} onChange={set('weightKg')} placeholder="e.g. 2.5"
                  />
                  {errors.weightKg && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.weightKg}</span>}
                </Field>
                <Field label="Service Type" required>
                  <select id="parcel-destination" style={inputStyle} value={form.destination} onChange={set('destination')}>
                    {DESTINATION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </Field>
                <Field label="Destination Office" required>
                  <select
                    id="parcel-destination-office"
                    style={{ ...inputStyle, borderColor: errors.destinationOffice ? 'hsl(var(--color-danger))' : undefined }}
                    value={form.destinationOffice} onChange={set('destinationOffice')}
                  >
                    <option value="">— Select office —</option>
                    {OFFICES.filter(o => o !== user?.office).map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.destinationOffice && <span style={{ color: 'hsl(var(--color-danger))', fontSize: '0.75rem' }}>{errors.destinationOffice}</span>}
                </Field>
                <Field label="Contents Description">
                  <input id="parcel-description" style={inputStyle} value={form.description} onChange={set('description')} placeholder="e.g. Clothing, electronics…" />
                </Field>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <Field label="Notes (optional)">
                  <textarea
                    id="parcel-notes"
                    rows={2}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    value={form.notes} onChange={set('notes')}
                    placeholder="Any special handling instructions…"
                  />
                </Field>
              </div>
            </div>
          </div>

          {/* Right — Pricing Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'sticky', top: '1rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: '700', marginBottom: '1.25rem', fontSize: '0.95rem' }}>💰 Price Calculator</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'hsl(var(--color-text-muted))' }}>Weight</span>
                  <span style={{ fontWeight: '600' }}>{form.weightKg ? `${form.weightKg} kg` : '—'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'hsl(var(--color-text-muted))' }}>Base Rate</span>
                  <span style={{ fontWeight: '600' }}>{pricing.base > 0 ? formatZAR(pricing.base) : '—'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'hsl(var(--color-text-muted))' }}>Surcharge</span>
                  <span style={{ fontWeight: '600' }}>{pricing.surcharge > 0 ? formatZAR(pricing.surcharge) : 'R 0.00'}</span>
                </div>
                <div style={{ height: '1px', background: 'hsla(var(--color-border),0.5)', margin: '0.25rem 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '700', fontSize: '1rem' }}>Total</span>
                  <span style={{
                    fontWeight: '800', fontSize: '1.4rem',
                    background: 'linear-gradient(135deg,hsl(var(--color-primary-light)),hsl(var(--color-accent)))',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    {pricing.total > 0 ? formatZAR(pricing.total) : '—'}
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', fontSize: '0.8rem', color: 'hsl(var(--color-text-muted))' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.4rem', color: 'hsl(var(--color-text-main))' }}>Logged by</p>
              <p>{user?.name}</p>
              <p style={{ marginTop: '0.2rem' }}>{user?.office} · {user?.role}</p>
            </div>

            <button
              id="submit-parcel-btn"
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', fontWeight: '600', gap: '0.5rem', opacity: submitting ? 0.7 : 1 }}
            >
              {submitting
                ? <><Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> Saving…</>
                : <><PackagePlus size={18} /> Log Parcel</>
              }
            </button>
          </div>
        </div>
      </form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default NewParcelPage;
