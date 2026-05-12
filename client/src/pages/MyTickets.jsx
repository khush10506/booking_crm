import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { tickets } from '../services/endpoints';

const statusColor = {
  open: 'bg-amber-500/10 text-amber-600',
  in_progress: 'bg-brand-500/10 text-brand-600',
  resolved: 'bg-emerald-500/10 text-emerald-600',
  closed: 'bg-slate-500/10 text-slate-600',
};

export default function MyTickets() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ subject: '', issue: '', priority: 'medium' });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => tickets.mine().then(setList);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('screenshot', file);
      await tickets.create(fd);
      toast.success('Ticket submitted');
      setForm({ subject: '', issue: '', priority: 'medium' });
      setFile(null);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="text-xl font-bold mb-4">Raise a ticket</h3>
        <form onSubmit={submit} className="space-y-3">
          <input className="input" placeholder="Subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          <textarea className="input" rows={4} placeholder="Describe your issue" required value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} />
          <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0])} className="text-sm" />
          <button disabled={busy} className="btn-primary w-full">{busy ? 'Submitting…' : 'Submit ticket'}</button>
        </form>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">My tickets</h3>
        <div className="space-y-3">
          {list.length === 0 ? (
            <div className="card text-slate-500 text-center">No tickets yet.</div>
          ) : (
            list.map((t) => (
              <div key={t.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="font-semibold">{t.subject}</div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>{t.status}</span>
                </div>
                <div className="text-sm text-slate-500 mt-1">{t.issue}</div>
                <div className="text-xs text-slate-400 mt-2">{new Date(t.created_at).toLocaleString()} · {t.priority} priority</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
