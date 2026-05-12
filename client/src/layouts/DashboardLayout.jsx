import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiCalendar, FiCreditCard, FiLifeBuoy, FiBell, FiUser, FiUsers, FiBarChart2, FiLogOut, FiPlusCircle } from 'react-icons/fi';

const userNav = [
  { to: '/dashboard', icon: FiHome, label: 'Overview' },
  { to: '/dashboard/book', icon: FiPlusCircle, label: 'Book' },
  { to: '/dashboard/appointments', icon: FiCalendar, label: 'My Appointments' },
  { to: '/dashboard/payments', icon: FiCreditCard, label: 'Payments' },
  { to: '/dashboard/tickets', icon: FiLifeBuoy, label: 'Support' },
  { to: '/dashboard/notifications', icon: FiBell, label: 'Notifications' },
  { to: '/dashboard/profile', icon: FiUser, label: 'Profile' },
];

const adminNav = [
  { to: '/admin', icon: FiBarChart2, label: 'Admin Overview' },
  { to: '/admin/users', icon: FiUsers, label: 'Users' },
  { to: '/admin/appointments', icon: FiCalendar, label: 'Appointments' },
  { to: '/admin/tickets', icon: FiLifeBuoy, label: 'Tickets' },
];

const supportNav = [
  { to: '/support', icon: FiHome, label: 'Support Overview' },
  { to: '/support/tickets', icon: FiLifeBuoy, label: 'Tickets' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const nav = user?.role === 'admin' ? adminNav : user?.role === 'support' ? supportNav : userNav;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 to-brand-50 dark:from-slate-950 dark:to-slate-900">
      <aside className="w-64 hidden md:flex flex-col p-4 gap-1 border-r border-slate-200/60 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-xl">
        <Link to="/" className="text-xl font-extrabold bg-hero-gradient bg-clip-text text-transparent px-3 py-4">
          BookFlow
        </Link>
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive ? 'bg-brand-500 text-white shadow' : 'hover:bg-white/70 dark:hover:bg-white/10'
              }`
            }
          >
            <Icon /> {label}
          </NavLink>
        ))}
        <button onClick={logout} className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-red-500/10 text-red-500">
          <FiLogOut /> Logout
        </button>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="px-6 py-4 flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-xl">
          <h1 className="font-semibold capitalize">{user?.role} Console</h1>
          <div className="flex items-center gap-3 text-sm">
            <div className="text-right">
              <div className="font-medium">{user?.name}</div>
              <div className="text-slate-500 text-xs">{user?.email}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-hero-gradient grid place-items-center text-white font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>
        <main className="p-6 flex-1"><Outlet /></main>
      </div>
    </div>
  );
}
