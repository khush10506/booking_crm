import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiVideo, FiCreditCard, FiShield } from 'react-icons/fi';

const features = [
  { icon: FiCalendar, title: 'Smart Scheduling', desc: 'Real-time availability with Google Calendar sync.' },
  { icon: FiVideo, title: 'Google Meet Built-in', desc: 'Auto-generate Meet links for online sessions.' },
  { icon: FiCreditCard, title: 'Razorpay Payments', desc: 'Secure consultation fee collection.' },
  { icon: FiShield, title: 'Role-based CRM', desc: 'User, Admin & Support workflows in one place.' },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <section className="pt-20 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 mb-4">
            Final Year Project · MERN Stack
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Smart Appointments,{' '}
            <span className="bg-hero-gradient bg-clip-text text-transparent">beautifully managed.</span>
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            A premium booking & CRM platform with Google Meet, Calendar, Razorpay and real-time notifications.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/register" className="btn-primary text-base px-6 py-3">Get Started Free</Link>
            <Link to="/services" className="btn-ghost text-base px-6 py-3">Browse Services</Link>
          </div>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 pb-20">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            viewport={{ once: true }}
            className="card hover:-translate-y-1 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-hero-gradient grid place-items-center text-white text-xl mb-4">
              <f.icon />
            </div>
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{f.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
