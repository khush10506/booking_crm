import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiGrid } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const ROLE_HOME = { admin: '/app/admin', support: '/app/support', user: '/app/overview' };

export default function Login() {
  const { login, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const u = await login(form.email, form.password);
      toast.success(`Welcome back, ${u.name}!`);
      const dest = loc.state?.from?.pathname || ROLE_HOME[u.role] || '/app/overview';
      nav(dest, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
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
        <div>
          <blockquote className="text-2xl font-semibold leading-snug mb-4">
            "Managing appointments used to take hours.<br />
            Now it takes seconds."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 grid place-items-center font-bold">A</div>
            <div>
              <p className="font-semibold text-sm">Arjun Mehta</p>
              <p className="text-white/60 text-xs">Wellness Coach · 500+ bookings</p>
            </div>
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
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg grid place-items-center" style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <FiGrid size={15} className="text-white" />
            </div>
            <span className="font-extrabold text-lg">BookFlow</span>
          </Link>

          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">Sign in</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
            New here?{' '}
            <Link to="/signup" className="text-brand-600 font-semibold hover:underline">Create a free account</Link>
          </p>

          <form onSubmit={submit} className="space-y-4">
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
                  placeholder="••••••••"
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
              {loading ? 'Signing in…' : 'Sign in to BookFlow'}
            </button>
          </form>

          <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-8">
            By signing in you agree to our{' '}
            <span className="underline cursor-pointer">Terms</span> and{' '}
            <span className="underline cursor-pointer">Privacy Policy</span>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
