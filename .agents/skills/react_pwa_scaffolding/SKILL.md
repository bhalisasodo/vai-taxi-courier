---
name: react_pwa_scaffolding
description: Bootstrap a production-ready React + Vite PWA with IndexedDB offline storage, premium Vanilla CSS design system, and multi-app directory structure. Used for Vai Taxi Courier core apps.
---

# React PWA Scaffolding

Use this skill when initializing a new React application within the Vai Taxi Courier workspace that must be offline-capable, installable as a PWA, and use the established premium design system.

## Stack Decisions

| Concern | Choice | Rationale |
|---|---|---|
| Framework | React 19 + Vite 6 | Fast HMR, ESM-native, small output |
| PWA | `vite-plugin-pwa` + Workbox | `autoUpdate` register type; no service-worker boilerplate |
| Offline DB | `idb` (IndexedDB wrapper) | Lightweight, promise-based, no server needed |
| Routing | `react-router-dom` v7 | Nested protected routes pattern |
| Icons | `lucide-react` | Consistent icon set across all apps |
| CSS | Vanilla CSS with HSL custom properties | No Tailwind; design tokens in `index.css` |

## Initialization Workflow

1. **Run npx in non-interactive mode** inside the target sub-directory:
   ```powershell
   npx -y create-vite@latest ./ --template react
   npm install react-router-dom idb lucide-react vite-plugin-pwa workbox-window
   ```

2. **Configure `vite.config.js`** — always include `VitePWA({ registerType: 'autoUpdate', manifest: { ... } })`.

3. **Establish the `src/` structure:**
   ```
   src/
     index.css          ← global design tokens + utility classes
     main.jsx           ← wrap with AuthProvider + ParcelProvider (or domain provider)
     App.jsx            ← BrowserRouter, route tree, Protected wrapper
     components/
       Layout.jsx       ← shell: Sidebar + TopBar + <Outlet />
       Sidebar.jsx      ← nav links with lucide icons
       TopBar.jsx       ← page title + SyncStatus + user menu
       SyncStatus.jsx   ← online/offline badge (navigator.onLine + events)
     context/
       AuthContext.jsx  ← mock users (Sprint 1), real API (Sprint 9+)
     pages/
       LoginPage.jsx
       DashboardPage.jsx
     utils/
       db.js            ← getDB(), addX(), updateX(), getAllX()
       pricing.js       ← calculatePrice(), formatZAR(), status constants
   ```

4. **Design System (`index.css`)** must define:
   - HSL CSS custom properties: `--color-primary`, `--color-accent`, `--color-success`, `--color-warning`, `--color-danger`, `--color-text-main`, `--color-text-muted`, `--color-surface`, `--color-surface-elevated`, `--color-border`
   - Utility classes: `.glass-panel`, `.btn`, `.btn-primary`, `.animate-fade-slide`
   - Dark background base: `hsl(222, 47%, 8%)` family

## Key Patterns

### Protected Route
```jsx
const Protected = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};
```

### IndexedDB store setup (`db.js`)
```js
const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB('app-db', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('items')) {
          const store = db.createObjectStore('items', { keyPath: 'id' });
          store.createIndex('status', 'status', { unique: false });
        }
      },
    });
  }
  return dbPromise;
};
```

### Tracking Number Generator
Format: `VAI-{OFFICE_CODE}-{YYYYMMDD}-{SEQ4}`
```js
export const generateTrackingNumber = (officeCode = 'CPT') => {
  const d = new Date();
  const date = [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('');
  const seq = String(Math.floor(Math.random() * 9000) + 1000);
  return `VAI-${officeCode.toUpperCase()}-${date}-${seq}`;
};
```

## Checklist Before Handing Off
- [ ] `vite.config.js` has VitePWA plugin with manifest icons
- [ ] `index.css` has all HSL tokens and `.glass-panel` class
- [ ] `AuthContext` wraps the app above `ParcelContext` in `main.jsx`
- [ ] `SyncStatus` is visible in `TopBar`
- [ ] All routes have unique `id=""` attributes on key buttons for browser testing
