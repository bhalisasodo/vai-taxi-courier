import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Truck, Inbox, BarChart3, Settings, HelpCircle, PackagePlus, FileText } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'New Parcel', icon: PackagePlus, path: '/new-parcel' },
    { title: 'Dispatch', icon: Truck, path: '/dispatch' },
    { title: 'Inbound', icon: Inbox, path: '/inbound' },
    { title: 'Reports', icon: BarChart3, path: '/reports' },
    { title: 'Waybills', icon: FileText, path: '/waybills' },
  ];

  const secondaryItems = [
    { title: 'Settings', icon: Settings, path: '/settings' },
    { title: 'Support', icon: HelpCircle, path: '/support' },
  ];

  return (
    <aside 
      style={{ 
        width: '260px', 
        height: '100vh', 
        background: 'hsla(var(--color-surface-elevated), 0.6)', 
        backdropFilter: 'blur(10px)',
        borderRight: '1px solid hsla(var(--color-border), 0.5)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 1rem',
        position: 'sticky',
        top: 0
      }}
    >
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          padding: '0 0.5rem 2rem 0.5rem',
          fontSize: '1.5rem',
          fontWeight: '800',
          color: 'hsl(var(--color-primary))',
          letterSpacing: '-1px'
        }}
      >
        <div 
          style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: 'var(--radius-sm)', 
            background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-accent)))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '900',
            fontSize: '1.2rem',
            boxShadow: 'var(--shadow-glow)'
          }}
        >V</div>
        <span className="text-gradient">Vai PMS</span>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {menuItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                textDecoration: 'none',
                color: isActive ? 'white' : 'hsl(var(--color-text-muted))',
                background: isActive ? 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-primary-light)))' : 'none',
                fontWeight: isActive ? '600' : '400',
                transition: 'all var(--transition-fast)',
                boxShadow: isActive ? 'var(--shadow-glow)' : 'none'
            })}
          >
            <item.icon size={20} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div 
        style={{ 
            marginTop: 'auto', 
            paddingTop: '2rem', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '0.25rem',
            borderTop: '1px solid hsla(var(--color-border), 0.5)'
        }}
      >
        {secondaryItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                textDecoration: 'none',
                color: 'hsl(var(--color-text-muted))',
                fontWeight: '400',
                transition: 'all var(--transition-fast)'
            })}
            onMouseOver={(e) => e.target.style.background = 'hsla(var(--color-surface-elevated), 0.8)'}
            onMouseOut={(e) => e.target.style.background = 'none'}
          >
            <item.icon size={20} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
