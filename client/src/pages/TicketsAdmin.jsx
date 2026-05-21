import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiChevronDown, FiChevronUp, FiSend } from 'react-icons/fi';
import { tickets } from '../services/endpoints';

const STATUSES = ['open', 'in_progress', 'resolved', 'closed'];
const statusColor = {
  open: 'bg-amber-500/10 text-amber-600',
  in_progress: 'bg-brand-500/10 text-brand-600',
  resolved: 'bg-emerald-500/10 text-emerald-600',
  closed: 'bg-slate-500/10 text-slate-600',
};
const priorityColor = { low: 'text-emerald-600', medium: 'text-amber-500', high: 'text-red-500' };

function Thread({ ticket, onRefresh }) {
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    try {
      await tickets.respond(ticket.id, reply);
      setReply('');
      toast.success('Reply sent');
      onRefresh();
    } catch {
      toast.error('Failed to send reply');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-4 border-t border-slate-100 dark:border-white/10 pt-4 space-y-3">
      {ticket.responses?.length > 0 ? (
        ticket.responses.map((r) => (
          <div key={r.id} className={`flex gap-2 ${r.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className="w-7 h-7 flex-shrink-0 rounded-full bg-hero-gradient grid place-items-center text-white text-xs font-bold">
              {r.author?.[0]?.toUpperCase()}
            </div>
            <div className={`max-w-sm px-3 py-2 rounded-xl text-sm ${r.role === 'user' ? 'bg-brand-500/10 text-brand-700 dark:text-brand-300 rounded-tr-none' : 'bg-slate-100 dark:bg-white/10 rounded-tl-none'}`}>
              <span className="font-semibold text-xs opacity-60">{r.author} · {r.role} </span>
              {r.message}
            </div>
          </div>
        ))
      ) : (
        <p className="text-xs text-slate-400 text-center">No replies yet.</p>
      )}
      {ticket.status !== 'closed' && (
        <form onSubmit={send} className="flex gap-2 pt-1">
          <input
            className="input flex-1 text-sm"
            placeholder="Reply to user…"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          <button type="submit" disabled={busy || !reply.trim()} className="btn-primary px-3 disabled:opacity-50">
            <FiSend />
          </button>
        </form>
      )}
    </div>
  );
}

export default function TicketsAdmin() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const load = () => tickets.all().then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const update = async (id, patch) => {
    try {
      await tickets.update(id, patch);
      load();
    } catch {
      toast.error('Update failed');
    }
  };

  const filtered = filter === 'all' ? list : list.filter((t) => t.status === filter);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Tickets ({filtered.length})</h2>
        <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((t) => (
          <motion.div key={t.id} layout className="card">
            <button className="w-full text-left" onClick={() => setExpanded(expanded === t.id ? null : t.id)}>
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">{t.subject}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{t.users?.name} · {t.users?.email}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                  {expanded === t.id ? <FiChevronUp className="text-slate-400" /> : <FiChevronDown className="text-slate-400" />}
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{t.issue}</p>
              <div className="flex gap-3 mt-2 text-xs text-slate-400">
                <span className={priorityColor[t.priority]}>{t.priority} priority</span>
                <span>{new Date(t.created_at).toLocaleDateString()}</span>
                {t.responses?.length > 0 && <span className="text-brand-500">{t.responses.length} repl{t.responses.length === 1 ? 'y' : 'ies'}</span>}
              </div>
            </button>

            <AnimatePresence>
              {expanded === t.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  {t.screenshot && (
                    <div className="mt-3">
                      <a href={`http://localhost:5000${t.screenshot}`} target="_blank" rel="noreferrer">
                        <img src={`http://localhost:5000${t.screenshot}`} alt="screenshot" className="max-h-40 rounded-lg border border-slate-200 dark:border-white/10 object-contain" />
                      </a>
                    </div>
                  )}
                  <Thread ticket={t} onRefresh={load} />

                  {/* Status control */}
                  <div className="mt-3 flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-white/10">
                    <span className="text-sm font-medium">Change status:</span>
                    <select
                      className="text-sm rounded-lg px-2 py-1 border border-slate-200 dark:border-white/10 bg-transparent"
                      value={t.status}
                      onChange={(e) => update(t.id, { status: e.target.value })}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
        {filtered.length === 0 && <div className="card text-slate-500 col-span-full text-center py-10">No tickets.</div>}
      </div>
    </div>
  );
}
