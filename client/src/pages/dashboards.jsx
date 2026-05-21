import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCalendar, FiCreditCard, FiTrendingUp, FiBell, FiPlus,
  FiArrowRight, FiUsers, FiTag, FiClock, FiCheckCircle,
  FiStar, FiZap, FiVideo, FiMapPin, FiLifeBuoy, FiUpload,
  FiPhoneCall, FiDollarSign, FiChevronDown, FiChevronUp,
  FiActivity, FiCheck, FiAlertCircle,
} from 'react-icons/fi';
import { appointments, payments, notifications, tickets } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';

// ── helpers ─────────────────────────────────────────────────────────────────
const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.3, ease: 'easeOut' },
});

const STATUS_CFG = {
  confirmed: { cls: 'bg-emerald-50 text-emerald-700 border border-emerald-100', dot: 'bg-emerald-500' },
  pending:   { cls: 'bg-amber-50 text-amber-700 border border-amber-100',       dot: 'bg-amber-500'   },
  completed: { cls: 'bg-blue-50 text-blue-700 border border-blue-100',          dot: 'bg-blue-500'    },
  cancelled: { cls: 'bg-red-50 text-red-600 border border-red-100',             dot: 'bg-red-500'     },
};

// ── KPI card (white with left-accent border) ─────────────────────────────────
const KPI_PALETTE = [
  { border: 'border-l-blue-500',   icon: 'bg-blue-50 text-blue-600'    },
  { border: 'border-l-emerald-500',icon: 'bg-emerald-50 text-emerald-600' },
  { border: 'border-l-violet-500', icon: 'bg-violet-50 text-violet-600' },
  { border: 'border-l-amber-500',  icon: 'bg-amber-50 text-amber-600'   },
];

const KpiCard = ({ icon: Icon, label, value, sub, colorIdx = 0, delay }) => {
  const c = KPI_PALETTE[colorIdx % 4];
  return (
    <motion.div {...fade(delay)}
      className={`bg-white rounded-xl border border-slate-200 border-l-[3px] ${c.border} p-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-slate-500 text-xs font-medium uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 leading-none">{value}</p>
          {sub && <p className="text-slate-400 text-xs mt-1.5">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg ${c.icon} grid place-items-center flex-shrink-0`}>
          <Icon size={18} />
        </div>
      </div>
    </motion.div>
  );
};

// ── Offer banner (light tinted) ──────────────────────────────────────────────
const OFFER_VARIANTS = {
  blue:  { wrap: 'bg-blue-50 border border-blue-100',     icon: 'bg-blue-100',    title: 'text-blue-900',    sub: 'text-blue-500',   code: 'bg-blue-100 text-blue-700 border border-blue-200' },
  green: { wrap: 'bg-emerald-50 border border-emerald-100', icon: 'bg-emerald-100', title: 'text-emerald-900', sub: 'text-emerald-500', code: '' },
  amber: { wrap: 'bg-amber-50 border border-amber-100',   icon: 'bg-amber-100',   title: 'text-amber-900',   sub: 'text-amber-500',  code: '' },
};

const OfferBanner = ({ icon, title, sub, code, variant = 'blue', delay }) => {
  const v = OFFER_VARIANTS[variant];
  return (
    <motion.div {...fade(delay)}
      className={`rounded-xl p-4 flex items-center gap-3 ${v.wrap} transition-all duration-150 hover:-translate-y-0.5`}>
      <div className={`w-9 h-9 rounded-lg ${v.icon} grid place-items-center flex-shrink-0 text-xl`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm ${v.title}`}>{title}</p>
        <p className={`text-xs mt-0.5 ${v.sub}`}>{sub}</p>
      </div>
      {code && (
        <span className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide ${v.code}`}>
          {code}
        </span>
      )}
    </motion.div>
  );
};

// ── Services data ────────────────────────────────────────────────────────────
const SERVICES = [
  { key: 'medical',   icon: '🏥', title: 'Medical',    desc: 'Dermat · Ortho · Cardio', original: null,   price: 'Free', badge: 'FREE',    isFree: true,  stars: 4.9, reviews: 312 },
  { key: 'tutoring',  icon: '📚', title: 'Tutoring',   desc: '1-on-1 academic · 60 min', original: '₹299', price: 'Free', badge: 'FREE',    isFree: true,  stars: 4.8, reviews: 203 },
  { key: 'career',    icon: '💼', title: 'Career',     desc: 'Resume & interviews',       original: '₹499', price: '₹299', badge: '40% OFF', isFree: false, stars: 4.8, reviews: 245 },
  { key: 'technical', icon: '💻', title: 'Technical',  desc: 'Code review & debugging',   original: '₹399', price: '₹249', badge: '38% OFF', isFree: false, stars: 4.7, reviews: 189 },
  { key: 'fitness',   icon: '💪', title: 'Fitness',    desc: 'Trainers & nutrition',       original: '₹599', price: '₹349', badge: 'POPULAR', isFree: false, stars: 4.6, reviews: 167 },
  { key: 'financial', icon: '💰', title: 'Financial',  desc: 'Investments & tax',          original: '₹449', price: '₹249', badge: '44% OFF', isFree: false, stars: 4.8, reviews: 156 },
];

const ServiceCard = ({ svc, delay }) => (
  <motion.div {...fade(delay)}
    whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(0,0,0,.08)' }}
    className="bg-white rounded-xl border border-slate-200 p-4 transition-all duration-200 cursor-pointer"
    style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
    <div className="flex items-start justify-between mb-2.5">
      <div className="w-10 h-10 rounded-xl bg-slate-50 grid place-items-center text-xl border border-slate-100">
        {svc.icon}
      </div>
      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
        svc.isFree
          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
          : 'bg-slate-100 text-slate-600 border-slate-200'
      }`}>
        {svc.badge}
      </span>
    </div>
    <h4 className="font-semibold text-sm text-slate-800">{svc.title}</h4>
    <p className="text-xs text-slate-500 mt-0.5 mb-2.5 leading-relaxed">{svc.desc}</p>
    <div className="flex items-center gap-1.5 mb-3">
      <FiStar className="text-amber-400 fill-amber-400 w-3 h-3 flex-shrink-0" />
      <span className="text-xs font-semibold text-slate-700">{svc.stars}</span>
      <span className="text-xs text-slate-400">({svc.reviews})</span>
    </div>
    <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
      <div className="flex items-baseline gap-1.5">
        {svc.original && (
          <span className="text-xs text-slate-400 line-through">{svc.original}</span>
        )}
        <span className={`text-base font-bold ${svc.isFree ? 'text-emerald-600' : 'text-slate-900'}`}>
          {svc.price}
        </span>
      </div>
      <Link to="/app/book"
        className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors">
        Book <FiArrowRight size={10} />
      </Link>
    </div>
  </motion.div>
);

// ── Mini calendar ────────────────────────────────────────────────────────────
const DAYS  = ['Su','Mo','Tu','We','Th','Fr','Sa'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function MiniCalendarPanel({ bookedDates }) {
  const today = new Date();
  const [cur, setCur] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const firstDay    = new Date(cur.y, cur.m, 1).getDay();
  const daysInMonth = new Date(cur.y, cur.m + 1, 0).getDate();
  const cells = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  const pad = n => String(n).padStart(2, '0');
  const isToday  = d => d === today.getDate() && cur.m === today.getMonth() && cur.y === today.getFullYear();
  const isBooked = d => bookedDates.has(`${cur.y}-${pad(cur.m+1)}-${pad(d)}`);
  const prev = () => setCur(c => c.m === 0 ? { y: c.y-1, m: 11 } : { ...c, m: c.m-1 });
  const next = () => setCur(c => c.m === 11 ? { y: c.y+1, m: 0 } : { ...c, m: c.m+1 });

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={prev} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center transition">
          <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span className="text-sm font-semibold text-slate-700">{MONTHS[cur.m]} {cur.y}</span>
        <button onClick={next} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center transition">
          <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map(d => <div key={d} className="text-center text-[10px] text-slate-400 font-medium py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((d, i) => (
          <div key={i} className="flex items-center justify-center h-7">
            {d ? (
              <div className={`relative w-7 h-7 flex items-center justify-center rounded-full text-xs font-medium transition-colors ${
                isToday(d) ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}>
                {d}
                {isBooked(d) && (
                  <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isToday(d) ? 'bg-white' : 'bg-blue-500'}`} />
                )}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-slate-100 flex gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />Today</span>
        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" />Booked</span>
      </div>
    </div>
  );
}

// ── Quick Actions ────────────────────────────────────────────────────────────
const QUICK_ACTIONS = [
  { to: '/app/book',             icon: FiPlus,       label: 'Book Appointment',  desc: 'Schedule a new session'   },
  { to: '/app/book?mode=online', icon: FiVideo,      label: 'Online Consultation',desc: 'Start a Google Meet session' },
  { to: '/app/appointments',     icon: FiCalendar,   label: 'View Appointments', desc: 'Manage your bookings'     },
  { to: '/app/payments',         icon: FiDollarSign, label: 'Payment History',   desc: 'View invoices & receipts' },
  { to: '/app/tickets',          icon: FiPhoneCall,  label: 'Contact Support',   desc: 'Raise a support ticket'   },
  { to: '/app/profile',          icon: FiUpload,     label: 'Update Profile',    desc: 'Edit your information'    },
];

const QuickActionsPanel = ({ delay = 0 }) => (
  <motion.div {...fade(delay)} className="bg-white rounded-xl border border-slate-200 overflow-hidden"
    style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <FiZap size={13} className="text-blue-500" />
        <span className="text-sm font-semibold text-slate-800">Quick Actions</span>
      </div>
      <span className="text-[10px] font-medium text-slate-400">6 shortcuts</span>
    </div>
    <div className="p-2">
      {QUICK_ACTIONS.map(({ to, icon: Icon, label }) => (
        <Link key={to} to={to}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm transition-all duration-150 group hover:bg-slate-50">
          <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-50 grid place-items-center flex-shrink-0 transition-colors">
            <Icon size={13} className="text-slate-500 group-hover:text-blue-600 transition-colors" />
          </div>
          <span className="flex-1 font-medium text-slate-700 group-hover:text-slate-900">{label}</span>
          <FiArrowRight size={12} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
        </Link>
      ))}
    </div>
  </motion.div>
);

// ── Collapsible section ──────────────────────────────────────────────────────
const CollapsibleSection = ({ title, icon: Icon, children, defaultOpen = true, badge }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors">
        <span className="font-semibold text-sm text-slate-800 flex items-center gap-2">
          <Icon size={13} className="text-slate-400" />
          {title}
          {badge > 0 && (
            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold grid place-items-center">
              {badge}
            </span>
          )}
        </span>
        {open
          ? <FiChevronUp size={13} className="text-slate-400" />
          : <FiChevronDown size={13} className="text-slate-400" />
        }
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}>
            <div className="px-4 pb-4 border-t border-slate-100">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const RightSidebar = ({ children }) => (
  <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
    {children}
  </div>
);

// ── User Dashboard ───────────────────────────────────────────────────────────
export const UserDashboard = () => {
  const { user } = useAuth();
  const [appts,  setAppts]       = useState([]);
  const [pays,   setPays]        = useState([]);
  const [notifs, setNotifs]      = useState([]);
  const [bookedDates, setBookedDates] = useState(new Set());

  useEffect(() => {
    appointments.mine().then(data => {
      setAppts(data);
      setBookedDates(new Set(data.filter(a => a.status !== 'cancelled').map(a => a.date)));
    }).catch(() => {});
    payments.mine().then(setPays).catch(() => {});
    notifications.mine().then(setNotifs).catch(() => {});
  }, []);

  const upcoming  = appts.filter(x => ['confirmed','pending'].includes(x.status));
  const totalPaid = pays.filter(x => x.payment_status === 'paid').reduce((s,x) => s + x.amount, 0);
  const unread    = notifs.filter(x => !x.read).length;
  const hour      = new Date().getHours();
  const greeting  = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-[1440px]">

      {/* ── Welcome bar ───────────────────────────────────────── */}
      <motion.div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {greeting}, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Here's a summary of your appointments and activity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unread > 0 && (
            <Link to="/app/notifications"
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition shadow-sm">
              <FiBell size={14} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full grid place-items-center">{unread}</span>
            </Link>
          )}
          <Link to="/app/book"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition shadow-sm">
            <FiPlus size={14} /> New Appointment
          </Link>
        </div>
      </motion.div>

      {/* ── Offer banners ─────────────────────────────────────── */}
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        <OfferBanner delay={0.04} icon="🎉" variant="blue"
          title="Flat 20% OFF your first booking" sub="New users only · Limited slots" code="BOOK20" />
        <OfferBanner delay={0.08} icon="🏥" variant="green"
          title="Free medical consultations" sub="No card required · Book instantly" />
        <OfferBanner delay={0.12} icon="⚡" variant="amber"
          title="Refer & earn ₹200" sub="Credited after friend's first booking" />
      </div>

      {/* ── KPI cards ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard delay={0.08} colorIdx={0} icon={FiCalendar}   label="Upcoming"       value={upcoming.length} sub="Active sessions" />
        <KpiCard delay={0.12} colorIdx={1} icon={FiCreditCard} label="Total Paid"
          value={totalPaid === 0 ? '₹0' : `₹${totalPaid.toLocaleString('en-IN')}`} sub="All time" />
        <KpiCard delay={0.16} colorIdx={2} icon={FiActivity}   label="Total Sessions" value={appts.length}    sub="Lifetime bookings" />
        <KpiCard delay={0.20} colorIdx={3} icon={FiBell}       label="Notifications"  value={unread}          sub="Unread" />
      </div>

      {/* ── 3-col main grid ───────────────────────────────────── */}
      <div className="grid lg:grid-cols-[1fr_1fr_288px] gap-5 items-start">

        {/* ══ LEFT ══════════════════════════════════════════════ */}
        <div className="space-y-5">

          {/* Upcoming appointments */}
          <motion.div {...fade(0.18)} className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                <FiClock className="text-blue-500" size={14} /> Upcoming Appointments
              </h3>
              <Link to="/app/appointments" className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                View all <FiArrowRight size={11} />
              </Link>
            </div>
            {upcoming.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <div className="w-12 h-12 rounded-xl bg-slate-100 grid place-items-center mx-auto mb-3">
                  <FiCalendar className="text-slate-400" size={20} />
                </div>
                <p className="text-slate-500 text-sm font-medium">No upcoming appointments</p>
                <p className="text-slate-400 text-xs mt-1">Book a session to get started</p>
                <Link to="/app/book"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700">
                  <FiPlus size={12} /> Book your first session
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {upcoming.slice(0, 5).map((x, i) => {
                  const sc = STATUS_CFG[x.status] || { cls: 'bg-slate-100 text-slate-600 border border-slate-200', dot: 'bg-slate-400' };
                  return (
                    <motion.div key={x.id} {...fade(0.22 + i * 0.04)}
                      className="px-5 py-3.5 flex items-center gap-4 hover:bg-slate-50/60 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 grid place-items-center text-xl border border-slate-100 flex-shrink-0">
                        {SERVICES.find(s => s.key === x.category)?.icon || '📅'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-slate-800 capitalize">{x.category} Consultation</p>
                        <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <FiCalendar size={10} /> {x.date}
                          <FiClock size={10} /> {x.time}
                          {x.mode === 'online' ? <FiVideo size={10} /> : <FiMapPin size={10} />}
                          <span className="capitalize">{x.mode}</span>
                        </p>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${sc.cls}`}>
                        <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${sc.dot}`} />
                        {x.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Activity summary */}
          <motion.div {...fade(0.24)} className="bg-white rounded-xl border border-slate-200 p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
            <h3 className="font-semibold text-sm text-slate-800 mb-4 flex items-center gap-2">
              <FiTrendingUp className="text-blue-500" size={14} /> Activity Summary
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'This Month',   value: appts.filter(a => a.date?.startsWith(new Date().toISOString().slice(0,7))).length, unit: 'sessions',       color: 'text-blue-600',    bg: 'bg-blue-50'    },
                { label: 'Completed',    value: appts.filter(a => a.status === 'completed').length,                                 unit: 'sessions',       color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'Amount Saved', value: `₹${(pays.reduce((s,p)=>s+p.amount,0)*0.2).toFixed(0)}`,                          unit: 'est. discounts', color: 'text-amber-600',   bg: 'bg-amber-50'   },
              ].map(s => (
                <div key={s.label} className={`rounded-lg p-3.5 ${s.bg} text-center`}>
                  <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs font-semibold text-slate-700 mt-1">{s.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{s.unit}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>{/* end LEFT */}

        {/* ══ CENTER ════════════════════════════════════════════ */}
        <div className="space-y-5">

          {/* Popular services */}
          <div>
            <motion.div {...fade(0.2)} className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                <FiZap className="text-blue-500" size={13} /> Popular Services
              </h3>
              <Link to="/app/book" className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                Book now <FiArrowRight size={11} />
              </Link>
            </motion.div>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map((svc, i) => <ServiceCard key={svc.key} svc={svc} delay={0.2 + i * 0.04} />)}
            </div>
          </div>

          {/* Recent payments */}
          <motion.div {...fade(0.3)} className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
            <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                <FiCreditCard className="text-blue-500" size={13} /> Recent Payments
              </h3>
              <Link to="/app/payments" className="text-xs font-medium text-blue-600 hover:text-blue-700">View all</Link>
            </div>
            {pays.length === 0 ? (
              <div className="px-4 py-7 text-center">
                <div className="w-10 h-10 rounded-xl bg-slate-50 grid place-items-center mx-auto mb-2">
                  <FiCreditCard className="text-slate-400" size={18} />
                </div>
                <p className="text-xs text-slate-400 font-medium">No payments yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {pays.slice(0, 5).map(p => (
                  <div key={p.id} className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50/60 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 grid place-items-center flex-shrink-0">
                      <FiCreditCard size={13} className="text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700 capitalize">{p.appointments?.category || 'Session'}</p>
                      <p className="text-[10px] text-slate-400">{p.created_at?.slice(0,10)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-800">₹{p.amount}</p>
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                        p.payment_status === 'paid'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {p.payment_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

        </div>{/* end CENTER */}

        {/* ══ RIGHT SIDEBAR ══════════════════════════════════════ */}
        <RightSidebar>

          {/* Quick Actions */}
          <QuickActionsPanel delay={0.1} />

          {/* Mini Calendar */}
          <CollapsibleSection title="Calendar" icon={FiCalendar}>
            <div className="pt-3">
              <MiniCalendarPanel bookedDates={bookedDates} />
            </div>
          </CollapsibleSection>

          {/* Notifications */}
          {notifs.length > 0 && (
            <CollapsibleSection title="Notifications" icon={FiBell} badge={unread} defaultOpen={unread > 0}>
              <div className="space-y-2 pt-3">
                {notifs.slice(0, 3).map(n => (
                  <div key={n.id} className={`flex items-start gap-2.5 p-2.5 rounded-lg ${!n.read ? 'bg-blue-50' : 'hover:bg-slate-50'} transition-colors`}>
                    <div className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${!n.read ? 'bg-blue-500' : 'bg-slate-300'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate">{n.title || 'Notification'}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  </div>
                ))}
                <Link to="/app/notifications"
                  className="block text-center text-xs text-blue-600 font-medium hover:text-blue-700 pt-1">
                  View all →
                </Link>
              </div>
            </CollapsibleSection>
          )}

          {/* Coupon */}
          <motion.div {...fade(0.35)} className="bg-blue-600 rounded-xl p-4 relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10" />
            <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider mb-1">Limited Offer</p>
            <p className="text-lg font-bold text-white leading-tight">20% OFF<br/>Your Next Booking</p>
            <p className="text-blue-200 text-xs mt-1 mb-3">Valid till end of month · No min. spend</p>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-blue-500 rounded-lg text-xs font-bold text-white border border-blue-400 tracking-wide">BOOK20</span>
              <Link to="/app/book"
                className="ml-auto text-xs font-semibold bg-white text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition">
                Use Now →
              </Link>
            </div>
          </motion.div>

          {/* Platform stats */}
          <motion.div {...fade(0.4)} className="bg-white rounded-xl border border-slate-200 p-4"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
            <h3 className="font-semibold text-sm text-slate-800 mb-3 flex items-center gap-2">
              <FiTrendingUp className="text-blue-500" size={13} /> Platform Highlights
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Happy Clients',    value: '10,000+', icon: '😊', bg: 'bg-blue-50'    },
                { label: 'Experts',          value: '500+',    icon: '👨‍⚕️', bg: 'bg-green-50'   },
                { label: 'Sessions Done',    value: '50K+',    icon: '✅', bg: 'bg-violet-50'  },
                { label: 'Avg Rating',       value: '4.8 ★',   icon: '⭐', bg: 'bg-amber-50'   },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-lg p-3 text-center`}>
                  <div className="text-base mb-0.5">{s.icon}</div>
                  <div className="text-sm font-bold text-slate-800">{s.value}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Need help */}
          <motion.div {...fade(0.45)} className="bg-white rounded-xl border border-slate-200 p-4"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-8 h-8 rounded-lg bg-blue-50 grid place-items-center">
                <FiLifeBuoy size={14} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-slate-800">Need Help?</h3>
                <p className="text-[10px] text-slate-400">Mon–Sat, 9am–6pm IST</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-3 mt-2">Our support team is ready to help with any issue.</p>
            <div className="flex gap-2">
              <Link to="/app/tickets"
                className="flex-1 text-center py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition">
                Raise Ticket
              </Link>
              <a href="mailto:support@bookflow.app"
                className="flex-1 text-center py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 transition">
                Email Us
              </a>
            </div>
          </motion.div>

        </RightSidebar>

      </div>{/* end 3-col grid */}

      {/* Mobile: Quick Actions */}
      <div className="lg:hidden mt-5">
        <QuickActionsPanel delay={0} />
      </div>

    </div>
  );
};

// ── Support Dashboard ─────────────────────────────────────────────────────────
export const SupportDashboard = () => {
  const [list, setList] = useState([]);
  useEffect(() => { tickets.all().then(setList).catch(() => {}); }, []);
  const open     = list.filter(t => t.status === 'open').length;
  const wip      = list.filter(t => t.status === 'in_progress').length;
  const resolved = list.filter(t => t.status === 'resolved').length;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-900">Support Console</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        <KpiCard colorIdx={3} icon={FiTag}         label="Open"        value={open}     />
        <KpiCard colorIdx={2} icon={FiTrendingUp}  label="In Progress" value={wip}      />
        <KpiCard colorIdx={1} icon={FiCheckCircle} label="Resolved"    value={resolved} />
      </div>
      <Link to="/support/tickets"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition shadow-sm">
        Go to ticket queue <FiArrowRight />
      </Link>
    </div>
  );
};
