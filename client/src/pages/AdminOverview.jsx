import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiUsers, FiCalendar, FiDollarSign, FiLifeBuoy,
} from 'react-icons/fi';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line, CartesianGrid, Area, AreaChart,
} from 'recharts';
import { admin } from '../services/endpoints';

const COLORS = ['#4f6bff', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
const PAY_COLORS = { paid: '#10b981', pending: '#f59e0b', failed: '#ef4444', refunded: '#6b7280' };

const Stat = ({ icon: Icon, label, value, accent, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="card"
  >
    <div className="flex items-center justify-between">
      <div>
        <div className="text-xs uppercase text-slate-500 tracking-wide">{label}</div>
        <div className="text-3xl font-bold mt-1">{value}</div>
      </div>
      <div className={`w-12 h-12 rounded-xl grid place-items-center text-white ${accent}`}>
        <Icon size={22} />
      </div>
    </div>
  </motion.div>
);

const Card = ({ title, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="card"
  >
    <h3 className="font-semibold mb-4 text-base">{title}</h3>
    {children}
  </motion.div>
);

export default function AdminOverview() {
  const [s, setS] = useState({
    users: 0, appointments: 0, openTickets: 0, revenue: 0,
    byCategory: [], revenueByDay: [], paymentStatus: [],
  });

  useEffect(() => { admin.stats().then(setS).catch(() => {}); }, []);

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Stat icon={FiUsers}     label="Total Users"     value={s.users}          accent="bg-brand-500"   delay={0} />
        <Stat icon={FiCalendar}  label="Appointments"    value={s.appointments}   accent="bg-emerald-500" delay={0.05} />
        <Stat icon={FiDollarSign} label="Revenue"        value={`₹${s.revenue.toLocaleString()}`} accent="bg-pink-500" delay={0.1} />
        <Stat icon={FiLifeBuoy}  label="Open Tickets"   value={s.openTickets}    accent="bg-amber-500"   delay={0.15} />
      </div>

      {/* Revenue over time */}
      <Card title="Revenue — last 14 days" delay={0.2}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={s.revenueByDay} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f6bff" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4f6bff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
            <Tooltip formatter={(v) => [`₹${v}`, 'Revenue']} />
            <Area type="monotone" dataKey="amount" stroke="#4f6bff" strokeWidth={2} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Two charts side-by-side */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Appointments by category" delay={0.25}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={s.byCategory} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" />
              <XAxis dataKey="category" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {s.byCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Category share" delay={0.3}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={s.byCategory}
                dataKey="count"
                nameKey="category"
                outerRadius={85}
                innerRadius={40}
                paddingAngle={3}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {s.byCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Payment status */}
      <Card title="Payment status breakdown" delay={0.35}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={s.paymentStatus} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" horizontal={false} />
            <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="status" tick={{ fontSize: 12 }} width={70} />
            <Tooltip />
            <Bar dataKey="count" radius={[0, 6, 6, 0]}>
              {s.paymentStatus.map((p, i) => (
                <Cell key={i} fill={PAY_COLORS[p.status] || COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
