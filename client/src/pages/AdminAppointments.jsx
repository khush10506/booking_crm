import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { appointments } from '../services/endpoints';

const STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];

export default function AdminAppointments() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('all');

  const load = () => appointments.all().then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const change = async (id, status) => {
    try {
      await appointments.updateStatus(id, status);
      toast.success('Updated');
      load();
    } catch (e) {
      toast.error('Failed');
    }
  };

  const filtered = filter === 'all' ? list : list.filter((a) => a.status === filter);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Appointments</h2>
        <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-white/10">
            <tr><th className="py-2">User</th><th>Category</th><th>Mode</th><th>When</th><th>Fee</th><th>Payment</th><th>Status</th></tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} className="border-b border-slate-100 dark:border-white/5">
                <td className="py-3">
                  <div className="font-medium">{a.users?.name || a.name}</div>
                  <div className="text-xs text-slate-500">{a.users?.email || a.email}</div>
                </td>
                <td className="capitalize">{a.category}</td>
                <td>{a.mode}</td>
                <td>{a.date} {a.time}</td>
                <td>₹{a.fee}</td>
                <td>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${a.payment_status === 'paid' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
                    {a.payment_status}
                  </span>
                </td>
                <td>
                  <select value={a.status} onChange={(e) => change(a.id, e.target.value)} className="text-sm rounded-lg px-2 py-1 border border-slate-200 dark:border-white/10 bg-transparent">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
