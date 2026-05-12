import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, loading } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toast.success('Account created!');
      nav('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen grid place-items-center px-4 bg-gradient-to-br from-brand-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="card w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-1">Create account</h2>
        <p className="text-slate-500 mb-6 text-sm">Start booking premium appointments</p>
        <label className="block text-sm font-medium mb-1">Full name</label>
        <input className="input mb-4" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label className="block text-sm font-medium mb-1">Email</label>
        <input className="input mb-4" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label className="block text-sm font-medium mb-1">Password</label>
        <input className="input mb-6" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button disabled={loading} className="btn-primary w-full py-3">{loading ? 'Creating…' : 'Create account'}</button>
        <p className="text-sm text-center mt-4 text-slate-500">
          Have an account?{' '}
          <Link to="/login" className="text-brand-600 font-medium">Sign in</Link>
        </p>
      </motion.form>
    </div>
  );
}
