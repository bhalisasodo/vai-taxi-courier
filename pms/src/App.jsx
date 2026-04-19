import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LoginPage     from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import NewParcelPage from './pages/NewParcelPage';
import WaybillsPage  from './pages/WaybillsPage';
import './index.css';

// Stub pages for routes that are Sprint 2+ work
const ComingSoon = ({ title }) => (
  <div className="animate-fade-slide" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '1rem', textAlign: 'center' }}>
    <div style={{ fontSize: '3rem', opacity: 0.4 }}>🚧</div>
    <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{title}</h2>
    <p style={{ color: 'hsl(var(--color-text-muted))', maxWidth: '380px' }}>
      This module is scheduled for a future sprint. Core Sprint 1 features are available now.
    </p>
  </div>
);

// Protected route — redirects to /login if not authenticated
const Protected = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected — wrapped in shell layout */}
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"  element={<DashboardPage />} />
          <Route path="new-parcel" element={<NewParcelPage />} />
          <Route path="waybills"   element={<WaybillsPage />} />
          <Route path="dispatch"   element={<ComingSoon title="Dispatch Management" />} />
          <Route path="inbound"    element={<ComingSoon title="Inbound Confirmation" />} />
          <Route path="reports"    element={<ComingSoon title="Reports & Analytics" />} />
          <Route path="settings"   element={<ComingSoon title="Settings" />} />
          <Route path="support"    element={<ComingSoon title="Support" />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
