import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const SyncStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '0.4rem 0.8rem', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.6rem',
        borderRadius: 'var(--radius-sm)',
        border: `1px solid hsla(var(--color-${isOnline ? 'success' : 'danger'}), 0.3)`,
        background: `hsla(var(--color-${isOnline ? 'success' : 'danger'}), 0.05)`,
        fontSize: '0.85rem',
        fontWeight: '500',
        color: `hsl(var(--color-${isOnline ? 'success' : 'danger'}))`
      }}
    >
      {isOnline ? (
        <>
          <Wifi size={14} />
          <span>Online</span>
          <div 
            style={{ 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: 'hsl(var(--color-success))',
              boxShadow: '0 0 8px hsl(var(--color-success) / 0.5)'
            }} 
          />
        </>
      ) : (
        <>
          <WifiOff size={14} />
          <span>Offline</span>
          <div 
            style={{ 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: 'hsl(var(--color-danger))',
              boxShadow: '0 0 8px hsl(var(--color-danger) / 0.5)'
            }} 
          />
        </>
      )}
    </div>
  );
};

export default SyncStatus;
