import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiCalendar, FiVideo, FiCreditCard, FiShield, FiZap, FiBell,
  FiUsers, FiArrowRight, FiCheck, FiStar, FiMessageCircle,
} from 'react-icons/fi';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.4, ease: 'easeOut' },
});

// ── Data ────────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: FiCalendar, title: 'Smart Scheduling',
    desc: 'Real-time availability powered by Google Calendar sync. No double-bookings, ever.',
    gradient: 'linear-gradient(135deg,#4f46e5,#6366f1)',
  },
  {
    icon: FiVideo, title: 'Google Meet Built-in',
    desc: 'Auto-generate Meet links for every online session. Zero manual setup.',
    gradient: 'linear-gradient(135deg,#059669,#10b981)',
  },
  {
    icon: FiCreditCard, title: 'Razorpay Payments',
    desc: 'Secure fee collection with instant confirmations and downloadable invoices.',
    gradient: 'linear-gradient(135deg,#ea580c,#f97316)',
  },
  {
    icon: FiShield, title: 'Role-based CRM',
    desc: 'Separate portals for Users, Admins, and Support — the right access for the right person.',
    gradient: 'linear-gradient(135deg,#7c3aed,#8b5cf6)',
  },
  {
    icon: FiZap, title: 'AI Assistant',
    desc: 'Groq-powered chat helps users find the right service, fill forms, and reschedule.',
    gradient: 'linear-gradient(135deg,#0ea5e9,#6366f1)',
  },
  {
    icon: FiBell, title: 'Real-time Notifications',
    desc: 'Push + email alerts for confirmations, reminders, and cancellations — via Socket.io.',
    gradient: 'linear-gradient(135deg,#ec4899,#f43f5e)',
  },
];

const SERVICES = [
  { icon: '🏥', name: 'Medical', fee: 'Free',  badge: 'FREE',    color: '#059669' },
  { icon: '💼', name: 'Career',  fee: '₹299',  badge: '40% OFF', color: '#4f46e5' },
  { icon: '💻', name: 'Tech',    fee: '₹249',  badge: '38% OFF', color: '#7c3aed' },
  { icon: '💪', name: 'Fitness', fee: '₹349',  badge: 'POPULAR', color: '#ea580c' },
  { icon: '📚', name: 'Tutor',   fee: '₹199',  badge: 'BEST VALUE', color: '#0ea5e9' },
  { icon: '⚖️', name: 'Legal',   fee: '₹299',  badge: 'TRUSTED', color: '#f59e0b' },
];

const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: '/month',
    desc: 'Perfect for individuals getting started.',
    features: ['Medical consultations free', '2 paid bookings/month', 'Email confirmations', 'Basic support'],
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

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Nutritionist · Mumbai',
    avatar: 'P',
    quote: 'BookFlow handles my entire client pipeline. The Google Meet auto-link alone saves me 30 min a day.',
    stars: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Career Coach · Bangalore',
    avatar: 'R',
    quote: 'The coupon system and Razorpay integration made it super easy to run seasonal promotions.',
    stars: 5,
  },
  {
    name: 'Sneha Iyer',
    role: 'Student · Delhi',
    avatar: 'S',
    quote: 'I booked a free medical consultation in under 2 minutes. The AI chat helped me choose the right service.',
    stars: 5,
  },
];

const STATS = [
  { value: '10,000+', label: 'Happy clients' },
  { value: '500+',    label: 'Expert providers' },
  { value: '50,000+', label: 'Sessions booked' },
  { value: '4.8 ★',   label: 'Average rating' },
];

// ── Sub-components ───────────────────────────────────────────────────────────
function StarRow({ n = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <FiStar key={i} size={13} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="overflow-x-hidden">

      {/* ══ Hero ═════════════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-28 px-6 text-center overflow-hidden">
        {/* bg blobs */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(ellipse,#6366f1 0%,transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl bg-pink-400" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl bg-violet-400" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 border border-brand-100 dark:border-brand-800 mb-6">
            🚀 Now with AI-powered scheduling
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
            Smart appointments,{' '}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg,#4f46e5,#8b5cf6,#ec4899)' }}>
              beautifully managed.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed">
            Book medical, career, fitness, and technical consultations with real-time availability,
            instant Google Meet links, and secure Razorpay payments — all in one place.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white text-base transition hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow: '0 6px 24px rgba(79,70,229,.40)' }}>
              Get started free <FiArrowRight size={16} />
            </Link>
            <Link to="/features"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/5 transition">
              Explore features
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-400 dark:text-slate-500">
            No credit card required · Free medical consultation included
          </p>
        </motion.div>

        {/* Social proof bar */}
        <motion.div {...fade(0.3)} className="mt-16 max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ Features ════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fade()} className="text-center mb-14">
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Everything you need to run your practice</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
              Purpose-built tools for service providers and clients. No bloat, no learning curve.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} {...fade(i * 0.07)}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200"
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)' }}>
                <div className="w-12 h-12 rounded-xl grid place-items-center text-white mb-5"
                  style={{ background: f.gradient }}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Services grid ═══════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fade()} className="text-center mb-14">
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Services</p>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Expert consultations, starting free</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3">Online or in-person · 30-minute sessions · Instant booking</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s, i) => (
              <motion.div key={s.name} {...fade(i * 0.06)}
                whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(0,0,0,.10)' }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 flex items-center gap-4 cursor-pointer transition-all duration-200">
                <div className="w-14 h-14 rounded-2xl grid place-items-center text-3xl bg-slate-50 dark:bg-slate-700 flex-shrink-0">
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-900 dark:text-white">{s.name}</h3>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: s.color }}>
                      {s.badge}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mb-2">30-min · Online &amp; offline</p>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white">{s.fee}</p>
                </div>
                <Link to="/signup"
                  className="flex-shrink-0 w-9 h-9 rounded-xl grid place-items-center text-white transition hover:opacity-80"
                  style={{ background: `linear-gradient(135deg,${s.color},${s.color}cc)` }}>
                  <FiArrowRight size={15} />
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div {...fade(0.3)} className="text-center mt-8">
            <Link to="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow: '0 4px 14px rgba(79,70,229,.30)' }}>
              Book a session <FiArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ Pricing ════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fade()} className="text-center mb-14">
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Simple, transparent pricing</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3">No hidden fees. Cancel anytime.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {PLANS.map((p, i) => (
              <motion.div key={p.name} {...fade(i * 0.08)}
                className={`relative rounded-2xl p-7 flex flex-col ${
                  p.highlight
                    ? 'text-white border-0'
                    : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700'
                }`}
                style={p.highlight ? {
                  background: 'linear-gradient(145deg,#1e1b4b,#4f46e5,#7c3aed)',
                  boxShadow: '0 20px 60px rgba(79,70,229,.35)',
                } : { boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)' }}>
                {p.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-amber-900">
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
                      <div className={`w-5 h-5 rounded-full grid place-items-center flex-shrink-0 ${
                        p.highlight ? 'bg-white/20' : 'bg-brand-50 dark:bg-brand-900/20'
                      }`}>
                        <FiCheck size={11} className={p.highlight ? 'text-white' : 'text-brand-600'} />
                      </div>
                      <span className={p.highlight ? 'text-white/85' : 'text-slate-600 dark:text-slate-300'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to={p.ctaTo}
                  className={`block text-center py-3 rounded-xl text-sm font-bold transition hover:opacity-90 ${
                    p.highlight
                      ? 'bg-white text-brand-700'
                      : 'text-white'
                  }`}
                  style={!p.highlight ? { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' } : {}}>
                  {p.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Testimonials ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fade()} className="text-center mb-14">
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Loved by providers &amp; clients</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} {...fade(i * 0.08)}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700"
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)' }}>
                <StarRow n={t.stars} />
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed my-4">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <div className="w-9 h-9 rounded-full grid place-items-center font-bold text-white flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Final CTA banner ════════════════════════════════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fade()}
            className="rounded-3xl p-12 text-center text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg,#1e1b4b 0%,#4f46e5 50%,#7c3aed 100%)', boxShadow: '0 20px 60px rgba(79,70,229,.30)' }}>
            {/* decorative circles */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/5" />
            <div className="relative z-10">
              <FiMessageCircle size={36} className="mx-auto mb-4 text-white/70" />
              <h2 className="text-4xl font-extrabold mb-3">Ready to get started?</h2>
              <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                Join 10,000+ users who use BookFlow to simplify their booking experience. Free to start.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/signup"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-brand-700 bg-white hover:bg-white/90 transition text-base">
                  Create free account <FiArrowRight size={16} />
                </Link>
                <Link to="/features"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white border border-white/25 hover:bg-white/10 transition text-base">
                  Learn more
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
