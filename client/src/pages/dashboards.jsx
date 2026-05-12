import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiCreditCard, FiUsers, FiTrendingUp, FiPlus } from 'react-icons/fi';
import { appointments, payments, notifications, admin, tickets } from '../services/endpoints';

const Stat = ({ icon: Icon, label, value, accent }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
    <div className="flex items-center justify-between">
      <div>
        <div className="text-xs uppercase text-slate-500 tracking-wide">{label}</div>
        <div className="text-3xl font-bold mt-1">{value}</div>
      </div>
      <div className={`w-12 h-12 rounded-xl grid place-items-center text-white ${accent}`}><Icon /></div>
    </div>
  </motion.div>
);

export const UserDashboard = () => {
  const [a, setA] = useState([]);
  const [p, setP] = useState([]);
  const [n, setN] = useState([]);

  useEffect(() => {
    appointments.mine().then(setA).catch(() => {});
    payments.mine().then(setP).catch(() => {});
    notifications.mine().then(setN).catch(() => {});
  }, []);

  const upcoming = a.filter((x) => x.status === 'confirmed' || x.status === 'pending').length;
  const paid = p.filter((x) => x.payment_status === 'paid').reduce((s, x) => s + x.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Welcome back 👋</h2>
        <Link to="/dashboard/book" className="btn-primary"><FiPlus /> Book appointment</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Stat icon={FiCalendar} label="Upcoming" value={upcoming} accent="bg-brand-500" />
        <Stat icon={FiCreditCard} label="Total Paid" value={`₹${paid}`} accent="bg-emerald-500" />
        <Stat icon={FiTrendingUp} label="Sessions" value={a.length} accent="bg-pink-500" />
        <Stat icon={FiUsers} label="Unread alerts" value={n.filter((x) => !x.read).length} accent="bg-amber-500" />
      </div>
      <div className="card">
        <h3 className="font-semibold mb-3">Recent appointments</h3>
        {a.length === 0 ? (
          <div className="text-slate-500 text-sm">No appointments yet — book your first session.</div>
        ) : (
          <ul className="space-y-2">
            {a.slice(0, 5).map((x) => (
              <li key={x.id} className="flex justify-between text-sm border-b border-slate-100 dark:border-white/5 py-2">
                <span className="capitalize font-medium">{x.category}</span>
                <span className="text-slate-500">{x.date} {x.time}</span>
                <span className="capitalize text-brand-600">{x.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export const SupportDashboard = () => {
  const [list, setList] = useState([]);
  useEffect(() => { tickets.all().then(setList).catch(() => {}); }, []);
  const open = list.filter((t) => t.status === 'open').length;
  const wip = list.filter((t) => t.status === 'in_progress').length;
  const resolved = list.filter((t) => t.status === 'resolved').length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Support Console</h2>
      <div className="grid sm:grid-cols-3 gap-5">
        <Stat icon={FiUsers} label="Open" value={open} accent="bg-amber-500" />
        <Stat icon={FiCalendar} label="In Progress" value={wip} accent="bg-brand-500" />
        <Stat icon={FiTrendingUp} label="Resolved" value={resolved} accent="bg-emerald-500" />
      </div>
      <div className="card">
        <Link to="/support/tickets" className="btn-primary">Go to ticket queue</Link>
      </div>
    </div>
  );
};
