import { openDB } from 'idb';

const DB_NAME = 'vai-pms-db';
const DB_VERSION = 1;
const STORE_PARCELS = 'parcels';

let dbPromise = null;

const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_PARCELS)) {
          const store = db.createObjectStore(STORE_PARCELS, { keyPath: 'trackingNumber' });
          store.createIndex('status', 'status', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
          store.createIndex('office', 'office', { unique: false });
        }
      },
    });
  }
  return dbPromise;
};

// ── Parcel CRUD ───────────────────────────────────────────────

export const addParcel = async (parcel) => {
  const db = await getDB();
  return db.put(STORE_PARCELS, parcel);
};

export const updateParcel = async (trackingNumber, updates) => {
  const db = await getDB();
  const existing = await db.get(STORE_PARCELS, trackingNumber);
  if (!existing) throw new Error(`Parcel ${trackingNumber} not found`);
  return db.put(STORE_PARCELS, { ...existing, ...updates, updatedAt: new Date().toISOString() });
};

export const getParcel = async (trackingNumber) => {
  const db = await getDB();
  return db.get(STORE_PARCELS, trackingNumber);
};

export const getAllParcels = async () => {
  const db = await getDB();
  return db.getAll(STORE_PARCELS);
};

export const getParcelsByStatus = async (status) => {
  const db = await getDB();
  return db.getAllFromIndex(STORE_PARCELS, 'status', status);
};

export const deleteParcel = async (trackingNumber) => {
  const db = await getDB();
  return db.delete(STORE_PARCELS, trackingNumber);
};

// ── Tracking Number Generator ─────────────────────────────────
// Format: VAI-{OFFICE_CODE}-{YYYYMMDD}-{SEQ4}
export const generateTrackingNumber = (officeCode = 'CPT') => {
  const date = new Date();
  const dateStr = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('');
  const seq = String(Math.floor(Math.random() * 9000) + 1000);
  return `VAI-${officeCode.toUpperCase()}-${dateStr}-${seq}`;
};
