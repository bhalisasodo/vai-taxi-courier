import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const Layout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'hsl(var(--color-surface-base))' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar />
        <main
          style={{
            flex: 1,
            padding: '2rem',
            overflowY: 'auto',
            background: 'linear-gradient(135deg, hsl(var(--color-surface-base)), hsla(var(--color-surface-elevated), 0.5))'
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
