import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome, FiCalendar, FiCreditCard, FiLifeBuoy, FiBell,
  FiUser, FiUsers, FiBarChart2, FiLogOut, FiPlusCircle,
  FiSearch, FiChevronDown, FiMenu, FiX, FiGrid, FiExternalLink,
  FiSettings,
} from 'react-icons/fi';
import AIChatWidget from '../components/AIChatWidget';

const userNav = [
  { to: '/app/overview',       icon: FiHome,       label: 'Overview',         section: 'main'    },
  { to: '/app/book',           icon: FiPlusCircle, label: 'Book Appointment',  section: 'main',    isNew: true },
  { to: '/app/appointments',   icon: FiCalendar,   label: 'My Appointments',  section: 'main'    },
  { to: '/app/payments',       icon: FiCreditCard, label: 'Payments',         section: 'main'    },
  { to: '/app/tickets',        icon: FiLifeBuoy,   label: 'Support',          section: 'account' },
  { to: '/app/notifications',  icon: FiBell,       label: 'Notifications',    section: 'account', badge: true },
  { to: '/app/profile',        icon: FiUser,       label: 'My Profile',       section: 'account' },
];
const adminNav = [
  { to: '/app/admin',              icon: FiBarChart2, label: 'Overview',     section: 'main' },
  { to: '/app/admin/users',        icon: FiUsers,     label: 'Users',        section: 'main' },
  { to: '/app/admin/appointments', icon: FiCalendar,  label: 'Appointments', section: 'main' },
  { to: '/app/admin/tickets',      icon: FiLifeBuoy,  label: 'Tickets',      section: 'main' },
];
const supportNav = [
  { to: '/app/overview', icon: FiHome,     label: 'Overview', section: 'main' },
  { to: '/app/support',  icon: FiLifeBuoy, label: 'Tickets',  section: 'main' },
];

const PAGE_TITLES = {
  '/app/overview':            'Overview',
  '/app/book':                'Book Appointment',
  '/app/appointments':        'My Appointments',
  '/app/payments':            'Payments',
  '/app/tickets':             'Support',
  '/app/notifications':       'Notifications',
  '/app/profile':             'My Profile',
  '/app/admin':               'Admin Overview',
  '/app/admin/users':         'Users',
  '/app/admin/appointments':  'Appointments',
  '/app/admin/tickets':       'Tickets',
  '/app/support':             'Support Console',
};

function NavSection({ label, items, unreadCount }) {
  return (
    <div className="mb-1">
      <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest px-3 pt-4 pb-1.5">
        {label}
      </p>
      {items.map(({ to, icon: Icon, label: lbl, badge, isNew }) => (
        <NavLink key={to} to={to} end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 mb-0.5 ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon size={15} className={isActive ? 'text-blue-600' : 'text-slate-400'} />
              <span className="flex-1">{lbl}</span>
              {badge && unreadCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold grid place-items-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
              {isNew && (
                <span className="text-[10px] font-semibold bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">
                  NEW
                </span>
              )}
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}

function Sidebar({ nav, user, logout, unreadCount, onClose }) {
  const main    = nav.filter(n => n.section === 'main');
  const account = nav.filter(n => n.section === 'account');

  return (
    <aside className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Logo */}
      <div className="flex items-center justify-between px-5 h-14 border-b border-slate-200 flex-shrink-0">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 grid place-items-center flex-shrink-0">
            <FiGrid className="text-white" size={13} />
          </div>
          <span className="text-slate-900 font-bold text-[15px] tracking-tight">BookFlow</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 md:hidden p-1 rounded-lg hover:bg-slate-100 transition">
            <FiX size={16} />
          </button>
        )}
      </div>

      {/* Role badge */}
      <div className="px-4 py-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium capitalize">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {user?.role} workspace
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <NavSection label="Menu" items={main} unreadCount={unreadCount} />
        {account.length > 0 && (
          <NavSection label="Account" items={account} unreadCount={unreadCount} />
        )}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-50">
          <div className="w-8 h-8 rounded-full bg-blue-600 grid place-items-center text-white font-semibold text-sm flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-slate-900 text-sm font-semibold truncate">{user?.name}</div>
            <div className="text-slate-400 text-xs truncate">{user?.email}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full mt-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all duration-150"
        >
          <FiLogOut size={14} className="text-slate-400" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

function Header({ user, unreadCount, setSidebarOpen }) {
  const [focused, setFocused]   = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef   = useRef(null);
  const location  = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] || 'Dashboard';

  useEffect(() => {
    const h = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <header className="h-14 flex items-center gap-4 px-6 bg-white/95 backdrop-blur-sm border-b border-slate-200 flex-shrink-0 sticky top-0 z-30">
      <button
        className="md:hidden btn-icon"
        onClick={() => setSidebarOpen(o => !o)}
      >
        <FiMenu size={17} />
      </button>

      <span className="hidden md:block font-semibold text-slate-800 text-sm min-w-fit">{pageTitle}</span>

      {/* Search */}
      <div className={`transition-all duration-200 ${focused ? 'flex-1 max-w-sm' : 'flex-1 max-w-xs'}`}>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border bg-slate-50 transition-all duration-200 ${
          focused ? 'border-blue-400 bg-white shadow-sm shadow-blue-100' : 'border-slate-200 hover:border-slate-300'
        }`}>
          <FiSearch size={13} className="text-slate-400 flex-shrink-0" />
          <input
            placeholder="Search…"
            className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none min-w-0"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {focused && (
            <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">⌘K</kbd>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Book Now CTA */}
        <Link to="/app/book" className="btn-primary text-xs px-3 py-2 hidden sm:inline-flex gap-1.5">
          <FiPlusCircle size={13} /> Book Now
        </Link>

        {/* Notifications */}
        <Link to="/app/notifications" className="btn-icon relative">
          <FiBell size={16} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white" />
          )}
        </Link>

        {/* Avatar dropdown */}
        <div className="relative" ref={dropRef}>
          <button
            onClick={() => setDropOpen(o => !o)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-blue-600 grid place-items-center text-white font-semibold text-xs flex-shrink-0">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm font-medium text-slate-700 hidden sm:block max-w-[80px] truncate">
              {user?.name?.split(' ')[0]}
            </span>
            <FiChevronDown size={12} className={`text-slate-400 transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {dropOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.12 }}
                className="absolute right-0 top-11 w-52 bg-white rounded-xl shadow-lg border border-slate-200 p-1.5 z-50"
              >
                <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
                  <div className="font-semibold text-sm text-slate-900">{user?.name}</div>
                  <div className="text-xs text-slate-400 truncate">{user?.email}</div>
                </div>
                {[
                  { to: '/app/profile',       icon: FiUser,        label: 'My Profile' },
                  { to: '/app/notifications',  icon: FiBell,        label: 'Notifications' },
                  { to: '/',                   icon: FiExternalLink,label: 'View Website' },
                ].map(({ to, icon: Icon, label }) => (
                  <Link key={to} to={to} onClick={() => setDropOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <Icon size={13} className="text-slate-400" /> {label}
                  </Link>
                ))}
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button onClick={() => { setDropOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                    <FiSettings size={13} className="text-slate-400" /> Settings
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const unreadCount = 3;

  const nav =
    user?.role === 'admin'   ? adminNav :
    user?.role === 'support' ? supportNav :
    userNav;

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col w-60 flex-shrink-0 sticky top-0 h-screen">
        <Sidebar nav={nav} user={user} logout={logout} unreadCount={unreadCount} />
      </div>

      {/* Mobile overlay sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 bottom-0 w-60 z-50 md:hidden shadow-xl"
            >
              <Sidebar nav={nav} user={user} logout={logout} unreadCount={unreadCount} onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header user={user} unreadCount={unreadCount} setSidebarOpen={setMobileOpen} />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex-1 p-6 overflow-auto"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>

      <AIChatWidget />
    </div>
  );
}
