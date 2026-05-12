import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { tickets } from '../services/endpoints';

const STATUSES = ['open', 'in_progress', 'resolved', 'closed'];
const statusColor = {
  open: 'bg-amber-500/10 text-amber-600',
  in_progress: 'bg-brand-500/10 text-brand-600',
  resolved: 'bg-emerald-500/10 text-emerald-600',
  closed: 'bg-slate-500/10 text-slate-600',
};

export default function TicketsAdmin() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('all');

  const load = () => tickets.all().then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const update = async (id, patch) => {
    try {
      await tickets.update(id, patch);
      toast.success('Updated');
      load();
    } catch {
      toast.error('Failed');
    }
  };

  const filtered = filter === 'all' ? list : list.filter((t) => t.status === filter);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Tickets</h2>
        <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="card">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-semibold">{t.subject}</div>
                <div className="text-xs text-slate-500">{t.users?.name} · {t.users?.email}</div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>{t.status}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{t.issue}</p>
            {t.screenshot && (
              <a href={t.screenshot} target="_blank" rel="noreferrer" className="text-xs text-brand-600 underline">View screenshot</a>
            )}
            <div className="mt-3 flex gap-2">
              <select className="text-sm rounded-lg px-2 py-1 border border-slate-200 dark:border-white/10 bg-transparent" value={t.status} onChange={(e) => update(t.id, { status: e.target.value })}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <span className="text-xs text-slate-400 self-center">priority: {t.priority}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="card text-slate-500 col-span-full text-center">No tickets.</div>}
      </div>
    </div>
  );
}
