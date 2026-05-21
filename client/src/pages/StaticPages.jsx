import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiCalendar, FiVideo, FiCreditCard, FiShield, FiZap, FiBell,
  FiUsers, FiCheck, FiArrowRight, FiBarChart2, FiMessageCircle,
} from 'react-icons/fi';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.35 },
});

// ── Features Page ────────────────────────────────────────────────────────────
const ALL_FEATURES = [
  { icon: FiCalendar,     title: 'Smart Scheduling',       desc: 'Real-time slot availability with Google Calendar sync. Prevent double-bookings automatically.',                                 gradient: 'linear-gradient(135deg,#4f46e5,#6366f1)' },
  { icon: FiVideo,        title: 'Google Meet Integration', desc: 'Auto-generate Meet links for every online session — no copy-pasting, no manual setup.',                                        gradient: 'linear-gradient(135deg,#059669,#10b981)' },
  { icon: FiCreditCard,   title: 'Razorpay Payments',       desc: 'Collect consultation fees securely. Instant payment confirmation + downloadable invoices.',                                    gradient: 'linear-gradient(135deg,#ea580c,#f97316)' },
  { icon: FiShield,       title: 'Role-based CRM',          desc: 'Separate experiences for Users, Admins, and Support agents — right information for the right person.',                          gradient: 'linear-gradient(135deg,#7c3aed,#8b5cf6)' },
  { icon: FiZap,          title: 'AI Scheduling Assistant', desc: 'Groq llama3 chat helps users pick the right service, complete forms, and reschedule in natural language.',                     gradient: 'linear-gradient(135deg,#0ea5e9,#6366f1)' },
  { icon: FiBell,         title: 'Real-time Notifications', desc: 'Socket.io push notifications + email alerts for every booking event — confirmation, reminder, cancellation.', gradient: 'linear-gradient(135deg,#ec4899,#f43f5e)' },
  { icon: FiUsers,        title: 'Multi-provider Support',  desc: 'Service providers can manage availability, block dates, and view their own appointment calendar.',                             gradient: 'linear-gradient(135deg,#14b8a6,#0ea5e9)' },
  { icon: FiBarChart2,    title: 'Admin Analytics',         desc: 'KPI dashboards showing bookings, revenue, service popularity, and user growth over time.',                                    gradient: 'linear-gradient(135deg,#f59e0b,#f97316)' },
  { icon: FiMessageCircle,title: 'Support Ticket System',   desc: 'Built-in ticket queue so users can raise issues and support agents can respond — all in one app.',                           gradient: 'linear-gradient(135deg,#6366f1,#ec4899)' },
];

export const FeaturesPage = () => (
  <div className="max-w-7xl mx-auto px-6 py-16">
    <motion.div {...fade()} className="text-center mb-14">
      <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Features</p>
      <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">
        Everything in one platform
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto text-lg">
        BookFlow comes fully loaded — no plugins, no stitching together third-party tools.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/signup"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition hover:opacity-90"
          style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow: '0 4px 14px rgba(79,70,229,.30)' }}>
          Get started free <FiArrowRight size={14} />
        </Link>
        <Link to="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/5 transition">
          View pricing
        </Link>
      </div>
    </motion.div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {ALL_FEATURES.map((f, i) => (
        <motion.div key={f.title} {...fade(i * 0.06)}
          className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)' }}>
          <div className="w-12 h-12 rounded-xl grid place-items-center text-white mb-5" style={{ background: f.gradient }}>
            <f.icon size={22} />
          </div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

// ── Pricing Page ─────────────────────────────────────────────────────────────
const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: '/month',
    desc: 'Perfect for individuals getting started.',
    features: ['Medical consultations free', '2 paid bookings/month', 'Email confirmations', 'Basic ticket support'],
    cta: 'Get started',
    ctaTo: '/signup',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₹499',
    period: '/month',
    desc: 'For power users who book regularly.',
    features: ['Unlimited bookings', 'Google Calendar sync', 'AI assistant access', 'Priority support', 'Coupon codes'],
    cta: 'Start free trial',
    ctaTo: '/signup',
    highlight: true,
    badge: 'Most popular',
  },
  {
    name: 'Business',
    price: '₹1,999',
    period: '/month',
    desc: 'For teams and service providers.',
    features: ['Everything in Pro', 'Multi-provider management', 'Admin CRM dashboard', 'Analytics & reports', 'Custom branding'],
    cta: 'Contact sales',
    ctaTo: '/about',
    highlight: false,
  },
];

export const PricingPage = () => (
  <div className="max-w-6xl mx-auto px-6 py-16">
    <motion.div {...fade()} className="text-center mb-14">
      <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Pricing</p>
      <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">
        Simple, transparent pricing
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg">No hidden fees. Cancel anytime.</p>
    </motion.div>
    <div className="grid md:grid-cols-3 gap-5 items-stretch">
      {PLANS.map((p, i) => (
        <motion.div key={p.name} {...fade(i * 0.08)}
          className={`relative rounded-2xl p-7 flex flex-col ${
            p.highlight ? 'text-white' : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700'
          }`}
          style={p.highlight ? {
            background: 'linear-gradient(145deg,#1e1b4b,#4f46e5,#7c3aed)',
            boxShadow: '0 20px 60px rgba(79,70,229,.35)',
          } : { boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)' }}>
          {p.badge && (
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-amber-900 whitespace-nowrap">
              {p.badge}
            </span>
          )}
          <div className="mb-5">
            <p className={`text-sm font-bold mb-1 ${p.highlight ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>{p.name}</p>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-extrabold">{p.price}</span>
              <span className={`text-sm mb-1.5 ${p.highlight ? 'text-white/60' : 'text-slate-400'}`}>{p.period}</span>
            </div>
            <p className={`text-sm mt-1.5 ${p.highlight ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>{p.desc}</p>
          </div>
          <ul className="space-y-2.5 flex-1 mb-7">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm">
                <div className={`w-5 h-5 rounded-full grid place-items-center flex-shrink-0 ${p.highlight ? 'bg-white/20' : 'bg-brand-50 dark:bg-brand-900/20'}`}>
                  <FiCheck size={11} className={p.highlight ? 'text-white' : 'text-brand-600'} />
                </div>
                <span className={p.highlight ? 'text-white/85' : 'text-slate-600 dark:text-slate-300'}>{f}</span>
              </li>
            ))}
          </ul>
          <Link to={p.ctaTo}
            className={`block text-center py-3 rounded-xl text-sm font-bold transition hover:opacity-90 ${p.highlight ? 'bg-white text-brand-700' : 'text-white'}`}
            style={!p.highlight ? { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' } : {}}>
            {p.cta}
          </Link>
        </motion.div>
      ))}
    </div>
    <motion.p {...fade(0.3)} className="text-center text-slate-400 dark:text-slate-500 text-sm mt-10">
      All plans include a 7-day free trial. No credit card required to sign up.
    </motion.p>
  </div>
);

// ── About Page ───────────────────────────────────────────────────────────────
export const AboutPage = () => (
  <div className="max-w-4xl mx-auto px-6 py-16">
    <motion.div {...fade()} className="mb-12">
      <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">About</p>
      <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-5">Built for the way people work today</h1>
      <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
        BookFlow is a final-year MERN project demonstrating a production-grade appointment booking &amp; CRM platform.
        It integrates Google Meet, Calendar, Razorpay, Groq AI, and Socket.io in a single cohesive experience.
      </p>
    </motion.div>

    <div className="grid sm:grid-cols-2 gap-5 mb-12">
      {[
        { label: 'Built with', value: 'React · Vite · Express · Supabase · Tailwind' },
        { label: 'Integrations', value: 'Google Calendar · Meet · Razorpay · Groq AI' },
        { label: 'Architecture', value: 'JWT Auth · REST API · Socket.io · Email' },
        { label: 'Design', value: 'SaaS-grade UI · Dark mode · Responsive · Accessible' },
      ].map((item) => (
        <motion.div key={item.label} {...fade(0.05)}
          className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">{item.label}</p>
          <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm">{item.value}</p>
        </motion.div>
      ))}
    </div>

    <motion.div {...fade(0.1)} className="rounded-2xl p-7 text-white"
      style={{ background: 'linear-gradient(135deg,#1e1b4b,#4f46e5)', boxShadow: '0 8px 32px rgba(79,70,229,.25)' }}>
      <h2 className="text-2xl font-bold mb-2">Contact &amp; Support</h2>
      <p className="text-white/70 mb-4 text-sm">Have a question or want to report an issue? Reach out to the team.</p>
      <p className="text-white/80 text-sm">
        Email: <a href="mailto:support@bookflow.app" className="underline hover:text-white">support@bookflow.app</a>
        <br />
        Support hours: Mon–Sat, 9am–6pm IST
      </p>
    </motion.div>
  </div>
);

// Keep legacy named exports for any remaining imports
export const About    = AboutPage;
export const Services = FeaturesPage;
export const Contact  = AboutPage;
