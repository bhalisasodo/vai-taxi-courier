// ── Vai Taxi Courier — Receipt Utilities ─────────────────────────
// Sprint 5-6: Thermal receipt printing via CSS @media print.
// QR codes generated client-side via the `qrcode` library.

import QRCode from 'qrcode';

/**
 * Generate a QR code as a data URL (PNG) for a given tracking number.
 * The QR encodes a future-proof tracking URL.
 * @param {string} trackingNumber
 * @returns {Promise<string>} data URL
 */
export const generateQRDataUrl = async (trackingNumber) => {
  const trackingUrl = `https://track.vaitaxi.co.za/${trackingNumber}`;
  return QRCode.toDataURL(trackingUrl, {
    width: 200,
    margin: 1,
    color: { dark: '#000000', light: '#ffffff' },
    errorCorrectionLevel: 'M',
  });
};

/**
 * Trigger the browser print dialog, scoped to the receipt element.
 * Uses CSS @media print to hide all other UI.
 */
export const printReceipt = () => {
  window.print();
};

/**
 * Format a date string as a human-readable receipt timestamp.
 * @param {string} isoString
 * @returns {string}
 */
export const formatReceiptDate = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleString('en-ZA', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  });
};
