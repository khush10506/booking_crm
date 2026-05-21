import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiGrid, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const PERKS = [
  'Free medical consultation on signup',
  'Smart Google Calendar sync',
  'Secure Razorpay payments',
  'AI scheduling assistant included',
];

export default function Register() {
  const { register, loading } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toast.success('Account created! Welcome to BookFlow 🎉');
      nav('/app/overview', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 text-white"
        style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #4f46e5 50%, #7c3aed 100%)' }}>
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/15 grid place-items-center">
            <FiGrid size={18} className="text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">BookFlow</span>
        </Link>

        <div className="space-y-8">
          <div>
            <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-3">What you get</p>
            <ul className="space-y-3">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/25 grid place-items-center flex-shrink-0">
                    <FiCheck size={12} className="text-emerald-400" />
                  </div>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl p-5 bg-white/10 border border-white/15">
            <p className="text-2xl font-bold mb-1">10,000+</p>
            <p className="text-white/60 text-sm">appointments booked through BookFlow</p>
          </div>
        </div>

        <div className="flex gap-6 text-white/50 text-xs">
          <span>© 2025 BookFlow</span>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/pricing" className="hover:text-white transition">Pricing</Link>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center px-6 py-12 bg-slate-50 dark:bg-slate-950">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg grid place-items-center" style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <FiGrid size={15} className="text-white" />
            </div>
            <span className="font-extrabold text-lg">BookFlow</span>
          </Link>

          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">Create account</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
            Already have one?{' '}
            <Link to="/login" className="text-brand-600 font-semibold hover:underline">Sign in</Link>
          </p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="input-label">Full name</label>
              <div className="relative">
                <FiUser size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-10"
                  placeholder="Arjun Mehta"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="input-label">Email address</label>
              <div className="relative">
                <FiMail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-10"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="input-label">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-10"
                  type="password"
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white text-sm transition hover:opacity-90 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow: '0 4px 14px rgba(79,70,229,.35)' }}
            >
              {loading ? 'Creating account…' : 'Get started free →'}
            </button>
          </form>

          <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-8">
            By creating an account you agree to our{' '}
            <span className="underline cursor-pointer">Terms</span> and{' '}
            <span className="underline cursor-pointer">Privacy Policy</span>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
