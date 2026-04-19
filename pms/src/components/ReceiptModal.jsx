import React, { useState, useEffect, useRef } from 'react';
import { Printer, X, Loader } from 'lucide-react';
import { generateQRDataUrl, printReceipt, formatReceiptDate } from '../utils/receipt';
import { formatZAR } from '../utils/pricing';

/**
 * ReceiptModal — Sprint 5-6
 *
 * Renders a print-ready receipt in a modal. When the user clicks Print,
 * the browser's native print dialog opens. CSS @media print (in index.css)
 * hides the app shell and shows only .receipt-sheet.
 *
 * Props:
 *   parcel  {object}   — the parcel record
 *   onClose {function} — close callback
 */
const ReceiptModal = ({ parcel, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [qrError, setQrError]     = useState(false);
  const receiptRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    generateQRDataUrl(parcel.trackingNumber)
      .then((url) => { if (!cancelled) setQrDataUrl(url); })
      .catch(() => { if (!cancelled) setQrError(true); });
    return () => { cancelled = true; };
  }, [parcel.trackingNumber]);

  // Close on backdrop click
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Escape key closes
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      {/* ── Modal backdrop ── */}
      <div
        id="receipt-modal-backdrop"
        onClick={handleBackdrop}
        style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1.5rem', animation: 'fadeIn 0.2s ease',
        }}
      >
        <div
          style={{
            background: 'hsl(222,47%,10%)',
            border: '1px solid hsla(var(--color-border),0.4)',
            borderRadius: 'var(--radius-lg)',
            width: '100%', maxWidth: '520px',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
          }}
        >
          {/* Modal header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid hsla(var(--color-border),0.3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Printer size={18} style={{ color: 'hsl(var(--color-primary))' }} />
              <span style={{ fontWeight: '700', fontSize: '1rem' }}>Print Receipt</span>
            </div>
            <button
              id="receipt-modal-close"
              onClick={onClose}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'hsl(var(--color-text-muted))', padding: '0.25rem',
                borderRadius: 'var(--radius-sm)',
                transition: 'color var(--transition-fast)',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'hsl(var(--color-text-main))'}
              onMouseLeave={e => e.currentTarget.style.color = 'hsl(var(--color-text-muted))'}
            >
              <X size={18} />
            </button>
          </div>

          {/* ── Receipt sheet (THIS element gets printed) ── */}
          <div style={{ padding: '1.5rem', overflowY: 'auto', maxHeight: '70vh' }}>
            <div ref={receiptRef} className="receipt-sheet">

              {/* Header */}
              <div className="receipt-header">
                <div className="receipt-logo">VAI TAXI COURIER</div>
                <div className="receipt-tagline">Reliable · Nationwide · Courier Services</div>
                <div className="receipt-divider" />
              </div>

              {/* Tracking number + QR side-by-side */}
              <div className="receipt-top-row">
                <div className="receipt-tracking-block">
                  <div className="receipt-label">TRACKING NUMBER</div>
                  <div className="receipt-tracking-number">{parcel.trackingNumber}</div>
                  <div className="receipt-label" style={{ marginTop: '0.5rem' }}>STATUS</div>
                  <div className="receipt-status-badge">{parcel.status}</div>
                </div>
                <div className="receipt-qr-block">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="QR Code" className="receipt-qr" />
                  ) : qrError ? (
                    <div className="receipt-qr-placeholder">QR N/A</div>
                  ) : (
                    <div className="receipt-qr-placeholder">
                      <Loader size={20} style={{ animation: 'spin 1s linear infinite' }} />
                    </div>
                  )}
                  <div className="receipt-qr-caption">Scan to track</div>
                </div>
              </div>

              <div className="receipt-divider" />

              {/* Sender / Recipient */}
              <div className="receipt-parties">
                <div className="receipt-party">
                  <div className="receipt-label">FROM</div>
                  <div className="receipt-party-name">{parcel.senderName}</div>
                  <div className="receipt-party-phone">{parcel.senderPhone}</div>
                  <div className="receipt-party-office">{parcel.office}</div>
                </div>
                <div className="receipt-party-arrow">→</div>
                <div className="receipt-party">
                  <div className="receipt-label">TO</div>
                  <div className="receipt-party-name">{parcel.recipientName}</div>
                  <div className="receipt-party-phone">{parcel.recipientPhone}</div>
                  <div className="receipt-party-office">{parcel.destinationOffice}</div>
                </div>
              </div>

              <div className="receipt-divider" />

              {/* Parcel details */}
              <div className="receipt-details-grid">
                {[
                  ['Weight',      `${parcel.weightKg} kg`],
                  ['Service',     parcel.destination ? parcel.destination.charAt(0).toUpperCase() + parcel.destination.slice(1) : '—'],
                  ['Description', parcel.description || '—'],
                  ['Logged by',   parcel.loggedBy],
                  ['Date',        formatReceiptDate(parcel.createdAt)],
                ].map(([k, v]) => (
                  <div key={k} className="receipt-detail-row">
                    <span className="receipt-label">{k}</span>
                    <span className="receipt-detail-value">{v}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-divider" />

              {/* Pricing */}
              <div className="receipt-pricing">
                <div className="receipt-price-label">TOTAL AMOUNT PAID</div>
                <div className="receipt-price-total">{formatZAR(parcel.price)}</div>
              </div>

              {/* Footer */}
              <div className="receipt-divider" />
              <div className="receipt-footer">
                <p>Thank you for choosing Vai Taxi Courier Services.</p>
                <p>For support: support@vaitaxi.co.za · 0800 VAI TAXI</p>
                <p>Track online: track.vaitaxi.co.za</p>
              </div>

            </div>
          </div>

          {/* Action buttons */}
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid hsla(var(--color-border),0.3)',
            display: 'flex', gap: '0.75rem', justifyContent: 'flex-end',
          }}>
            <button
              onClick={onClose}
              style={{
                padding: '0.65rem 1.25rem', borderRadius: 'var(--radius-md)',
                border: '1px solid hsla(var(--color-border),0.5)',
                background: 'hsla(var(--color-surface-elevated),0.5)',
                cursor: 'pointer', fontSize: '0.875rem', fontWeight: '600',
                color: 'hsl(var(--color-text-main))',
              }}
            >
              Cancel
            </button>
            <button
              id="receipt-print-btn"
              onClick={printReceipt}
              disabled={!qrDataUrl && !qrError}
              className="btn btn-primary"
              style={{ gap: '0.5rem', padding: '0.65rem 1.25rem', opacity: (!qrDataUrl && !qrError) ? 0.6 : 1 }}
            >
              <Printer size={16} /> Print Receipt
            </button>
          </div>
        </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </>
  );
};

export default ReceiptModal;
