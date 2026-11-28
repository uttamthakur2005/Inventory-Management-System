import { createContext, useContext, useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { get, post, errMsg } from './api';
import { Dashboard, Resource, Transactions, Movements, Reports } from './pages';

const Auth = createContext(null);
export const useAuth = () => useContext(Auth);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [perms, setPerms] = useState([]); const [ready, setReady] = useState(!sessionStorage.getItem('ims_token'));
  useEffect(() => { if (sessionStorage.getItem('ims_token')) get('/auth/me').then((r) => { setUser(r.data.user); setPerms(r.data.permissions); }).catch(() => sessionStorage.removeItem('ims_token')).finally(() => setReady(true)); }, []);
  const login = async (email, password) => { const r = await post('/auth/login', { email, password }); sessionStorage.setItem('ims_token', r.data.token); setUser(r.data.user); setPerms(r.data.user.permissions); return r.data.user; };
  const logout = async () => { try { await post('/auth/logout'); } catch { /* token already invalid */ } sessionStorage.removeItem('ims_token'); setUser(null); setPerms([]); };
  return <Auth.Provider value={{ user, perms, ready, login, logout, can: (p) => perms.includes(p) }}>{children}</Auth.Provider>;
}

function StockPath() {
  const [q, setQ] = useState(1240); const [k, setK] = useState(0);
  useEffect(() => { const seq = [24, -8, 36, -14, 18]; let i = 0; const t = setInterval(() => { setQ((x) => Math.max(0, x + seq[i % seq.length])); setK((x) => x + 1); i++; }, 2600); return () => clearInterval(t); }, []);
  return (
    <div className="stock-visual" aria-label="Animated inventory flow illustration">
      <div className="stock-visual-top"><span><i /> STOCK FLOW PREVIEW</span><span className="stock-date">ILLUSTRATIVE</span></div>
      <div className="stock-chart">
        <div className="chart-caption"><span>Sample inventory trend</span><b>MOTION PREVIEW</b></div>
        <div className="chart-bars" aria-hidden="true">{[34, 48, 39, 62, 49, 78, 58, 88, 66, 100, 75, 91].map((height, index) => <i key={index} style={{ '--bar-height': `${height}%`, '--bar-delay': `${index * 55}ms` }} />)}</div>
        <div className="chart-axis"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
      </div>
      <div className="flow-card">
        <div className="flow-card-heading"><span>Example stock quantity</span><span className="live-tag"><i /> SAMPLE</span></div>
        <div className="flow-total"><strong key={k}>{q.toLocaleString('en-IN')}</strong><span>units</span><em>↑ healthy</em></div>
        <div className="flow-track">
          <div className="flow-endpoint"><span className="flow-icon purchase-icon">↓</span><span><b>Purchase</b><small>stock in</small></span></div>
          <div className="flow-line"><i /><i /></div>
          <div className="flow-engine"><span>IMS</span><small>stockService</small></div>
          <div className="flow-line flow-line-last"><i /></div>
          <div className="flow-endpoint"><span className="flow-icon sale-icon">↑</span><span><b>Sale</b><small>stock out</small></span></div>
        </div>
        <div className="flow-card-foot"><span><i /> Stock changes leave a history</span><span>Illustrative</span></div>
      </div>
    </div>);
}

function Login() {
  const { login, user } = useAuth(); const nav = useNavigate(); const [f, setF] = useState({ email: '', password: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [showPassword, setShowPassword] = useState(false);
  if (user) return <Navigate to="/" replace />;
  const go = async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { await login(f.email, f.password); nav('/'); } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); } };
  return (
    <main className="login-page">
      <section className="login-showcase">
        <div className="showcase-orb showcase-orb-one" />
        <div className="showcase-orb showcase-orb-two" />
        <div className="showcase-grid" />
        <div className="showcase-content">
          <a className="brand-lockup" href="/login" aria-label="IMS home">
            <span className="brand-mark"><BrandIcon /></span>
            <span><b>stockwise</b><small>INVENTORY, IN SYNC</small></span>
          </a>
          <div className="showcase-copy">
            <span className="eyebrow"><i /> YOUR BUSINESS, IN BALANCE</span>
            <h1>Make every<br /><span>move count.</span></h1>
            <p>One clear view of your products, purchases and sales. Know what you have—and exactly why it changed.</p>
          </div>
          <StockPath />
          <div className="showcase-footer"><span>INVENTORY MANAGEMENT SYSTEM</span><span>BUILT FOR BETTER BUSINESS <b>↗</b></span></div>
        </div>
      </section>
      <section className="login-panel">
        <div className="login-mobile-brand"><span className="brand-mark"><BrandIcon /></span><b>stockwise</b></div>
        <div className="login-card">
          <div className="login-heading">
            <span className="login-kicker">WELCOME BACK</span>
            <h2>Sign in to your<br /><span>workspace.</span></h2>
            <p>Your inventory is right where you left it.</p>
          </div>
          <form onSubmit={go} className="login-form">
            <label className="login-field">
              <span>Email address</span>
              <span className="login-input-wrap"><MailIcon /><input type="email" required autoComplete="username" placeholder="you@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></span>
            </label>
            <label className="login-field">
              <span>Password</span>
              <span className="login-input-wrap"><LockIcon /><input type={showPassword ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter your password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
                <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOffIcon /> : <EyeIcon />}</button>
              </span>
            </label>
            {err && <p role="alert" className="login-error"><span>!</span>{err}</p>}
            <button className="login-submit" disabled={busy}>{busy ? <><span className="login-spinner" />Signing you in…</> : <>Sign in to dashboard <span>↗</span></>}</button>
          </form>
          <div className="login-security"><span><ShieldIcon /></span><p><b>Your workspace is private</b><small>Access is managed by your system administrator.</small></p></div>
          <p className="login-terms">No account yet? <b>Ask your administrator for access.</b></p>
        </div>
        <div className="login-panel-footer"><span>© 2026 STOCKWISE IMS</span><span>SECURE INVENTORY MANAGEMENT</span></div>
      </section>
    </main>);
}

function BrandIcon() {
  return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 10.5 16 4l11 6.5v11L16 28 5 21.5v-11Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="m5.5 10.7 10.5 6 10.5-6M16 17v10" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="m11 7 11 6.5" stroke="currentColor" strokeWidth="2.4" /></svg>;
}
function MailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" /><path d="m5 7 7 5.5L19 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function LockIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="10" width="15" height="11" rx="3" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;
}
function EyeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.8 12s3.2-6 9.2-6 9.2 6 9.2 6-3.2 6-9.2 6-9.2-6-9.2-6Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" /></svg>;
}
function EyeOffIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A9.7 9.7 0 0 1 12 6c6 0 9.2 6 9.2 6a15 15 0 0 1-3.1 3.8M6.2 6.8C4 8.3 2.8 12 2.8 12s3.2 6 9.2 6c.8 0 1.6-.1 2.3-.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;
}
function ShieldIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 6v5.5c0 4.7-3.4 8-8 9.5-4.6-1.5-8-4.8-8-9.5V6l8-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="m8.7 12.2 2.2 2.2 4.5-4.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const NAV = [
  ['/dashboard', 'Dashboard', 'dashboard.view', '◫', 'OVERVIEW'],
  ['/products', 'Products', 'products.view', '▦', 'CATALOG'],
  ['/categories', 'Categories', 'products.manage', '⌗', 'CATALOG'],
  ['/suppliers', 'Suppliers', 'contacts.manage', '⇣', 'CONTACTS'],
  ['/customers', 'Customers', 'contacts.manage', '♧', 'CONTACTS'],
  ['/purchases', 'Purchases', 'purchases.manage', '↙', 'OPERATIONS'],
  ['/sales', 'Sales', 'sales.view', '↗', 'OPERATIONS'],
  ['/movements', 'Stock movements', 'stock.view', '⇄', 'OPERATIONS'],
  ['/reports', 'Reports', 'reports.view', '▤', 'INSIGHTS'],
  ['/users', 'Users', 'users.manage', '♙', 'ADMINISTRATION']
];

function Layout() {
  const { user, ready, can, logout } = useAuth(); const [open, setOpen] = useState(false); const [toasts, setToasts] = useState([]); const location = useLocation();
  useEffect(() => { const h = (e) => { const id = Math.random(); setToasts((t) => [...t, { id, ...e.detail }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500); }; addEventListener('ims-toast', h); return () => removeEventListener('ims-toast', h); }, []);
  if (!ready) return <p className="p-8">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  const currentPage = NAV.find(([path]) => path === location.pathname)?.[1] || 'Workspace';
  const groups = [...new Set(NAV.map(([, , , , group]) => group))];
  return (
    <div className="app-shell">
      {open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <aside className={`app-sidebar ${open ? 'sidebar-open' : ''}`}>
        <NavLink className="app-brand" to="/dashboard" onClick={() => setOpen(false)}>
          <span className="app-brand-mark"><BrandIcon /></span>
          <span><b>stockwise</b><small>INVENTORY, IN SYNC</small></span>
          <span className="brand-plan">IMS</span>
        </NavLink>
        <div className="sidebar-caption">YOUR WORKSPACE</div>
        <nav className="sidebar-nav">
          {groups.map((group) => {
            const links = NAV.filter(([, , permission, , section]) => section === group && can(permission));
            if (!links.length) return null;
            return <div className="nav-group" key={group}>
              <span className="nav-group-title">{group}</span>
              {links.map(([to, label, , icon]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
                <span className="nav-icon">{icon}</span><span>{label}</span>{to === '/movements' && <span className="nav-link-arrow">↗</span>}
              </NavLink>)}
            </div>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><span className="help-spark">✦</span><b>Inventory, in sync.</b><small>Every change leaves a trail.</small></div>
          <div className="sidebar-account"><span className="account-avatar">{user.name?.slice(0, 1).toUpperCase()}</span><span className="account-copy"><b>{user.name}</b><small>{user.role}</small></span><button className="account-logout" onClick={logout} aria-label="Log out" title="Log out">↗</button></div>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation"><span>☰</span></button>
          <div className="topbar-crumb"><span>WORKSPACE</span><i>/</i><b>{currentPage}</b></div>
          <div className="topbar-right"><span className="topbar-status"><i /> SYSTEM ONLINE</span><span className="topbar-divider" /><span className="topbar-date">{new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: '2-digit', month: 'short' }).format(new Date())}</span><span className="topbar-avatar">{user.name?.slice(0, 1).toUpperCase()}</span></div>
        </header>
        <main key={location.pathname} className="app-content"><Outlet /></main>
      </div>
      <div className="toast-stack" aria-live="polite">{toasts.map((t) => <div key={t.id} className={`app-toast ${t.bad ? 'app-toast-bad' : ''}`}><span>{t.bad ? '!' : '✓'}</span>{t.msg}</div>)}</div>
    </div>);
}

const Gate = ({ p, children }) => { const { can } = useAuth(); return can(p) ? children : <div className="card p-6">You do not have permission to open this page (403).</div>; };
const Home = () => { const { can } = useAuth(); return <Navigate to={can('dashboard.view') ? '/dashboard' : '/products'} replace />; };

export default function App() {
  return (
    <AuthProvider><Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Gate p="dashboard.view"><Dashboard /></Gate>} />
        {['products', 'categories', 'suppliers', 'customers', 'users'].map((k) => <Route key={k} path={k} element={<Resource kind={k} />} />)}
        <Route path="purchases" element={<Gate p="purchases.manage"><Transactions kind="purchases" /></Gate>} />
        <Route path="sales" element={<Gate p="sales.view"><Transactions kind="sales" /></Gate>} />
        <Route path="movements" element={<Gate p="stock.view"><Movements /></Gate>} />
        <Route path="reports" element={<Gate p="reports.view"><Reports /></Gate>} />
        <Route path="*" element={<Home />} /></Route></Routes></AuthProvider>);
}
