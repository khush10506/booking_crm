import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiDollarSign, FiLifeBuoy } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { admin } from '../services/endpoints';

const COLORS = ['#4f6bff', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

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

export default function AdminOverview() {
  const [s, setS] = useState({ users: 0, appointments: 0, openTickets: 0, revenue: 0, byCategory: [] });
  useEffect(() => {
    admin.stats().then(setS).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Stat icon={FiUsers} label="Users" value={s.users} accent="bg-brand-500" />
        <Stat icon={FiCalendar} label="Appointments" value={s.appointments} accent="bg-emerald-500" />
        <Stat icon={FiDollarSign} label="Revenue" value={`₹${s.revenue}`} accent="bg-pink-500" />
        <Stat icon={FiLifeBuoy} label="Open Tickets" value={s.openTickets} accent="bg-amber-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Appointments by category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={s.byCategory}>
              <XAxis dataKey="category" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" radius={[8, 8, 0, 0]} fill="#4f6bff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Category share</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={s.byCategory} dataKey="count" nameKey="category" outerRadius={90} label>
                {s.byCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
