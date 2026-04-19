import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getAllParcels, addParcel, updateParcel, deleteParcel, generateTrackingNumber
} from '../utils/db';
import { calculatePrice } from '../utils/pricing';

const ParcelContext = createContext(null);

export const ParcelProvider = ({ children }) => {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all parcels from IndexedDB on mount
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const all = await getAllParcels();
      // Sort newest first
      all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setParcels(all);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  /**
   * Log a new parcel.
   * @param {object} formData - Fields from the New Parcel form
   * @param {object} loggedBy - { id, name, office } from AuthContext user
   */
  const logParcel = useCallback(async (formData, loggedBy) => {
    const officeCode = loggedBy.office?.split(' ')[0]?.toUpperCase().slice(0, 3) ?? 'VAI';
    const trackingNumber = generateTrackingNumber(officeCode);
    const { total } = calculatePrice(parseFloat(formData.weightKg), formData.destination);

    const parcel = {
      trackingNumber,
      senderName:      formData.senderName,
      senderPhone:     formData.senderPhone,
      recipientName:   formData.recipientName,
      recipientPhone:  formData.recipientPhone,
      destination:     formData.destination,
      destinationOffice: formData.destinationOffice,
      weightKg:        parseFloat(formData.weightKg),
      description:     formData.description || '',
      price:           total,
      status:          'Logged',
      office:          loggedBy.office,
      loggedBy:        loggedBy.name,
      loggedById:      loggedBy.id,
      createdAt:       new Date().toISOString(),
      updatedAt:       new Date().toISOString(),
      notes:           formData.notes || '',
    };

    await addParcel(parcel);
    await refresh();
    return parcel;
  }, [refresh]);

  const changeStatus = useCallback(async (trackingNumber, newStatus, notes = '') => {
    await updateParcel(trackingNumber, { status: newStatus, notes });
    await refresh();
  }, [refresh]);

  const removeParcel = useCallback(async (trackingNumber) => {
    await deleteParcel(trackingNumber);
    await refresh();
  }, [refresh]);

  // ── Computed stats ────────────────────────────────────────────
  const today = new Date().toDateString();

  const stats = {
    totalToday:        parcels.filter(p => new Date(p.createdAt).toDateString() === today).length,
    outbound:          parcels.filter(p => p.status === 'Dispatched' || p.status === 'In Transit').length,
    awaitingCollection: parcels.filter(p => p.status === 'Arrived').length,
    revenueToday:      parcels
      .filter(p => new Date(p.createdAt).toDateString() === today)
      .reduce((sum, p) => sum + (p.price || 0), 0),
  };

  return (
    <ParcelContext.Provider value={{
      parcels, loading, error, stats,
      logParcel, changeStatus, removeParcel, refresh
    }}>
      {children}
    </ParcelContext.Provider>
  );
};

export const useParcels = () => {
  const ctx = useContext(ParcelContext);
  if (!ctx) throw new Error('useParcels must be used inside ParcelProvider');
  return ctx;
};
