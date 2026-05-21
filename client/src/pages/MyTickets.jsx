import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiChevronDown, FiChevronUp, FiSend, FiPaperclip } from 'react-icons/fi';
import { tickets } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';

const statusColor = {
  open: 'bg-amber-500/10 text-amber-600',
  in_progress: 'bg-brand-500/10 text-brand-600',
  resolved: 'bg-emerald-500/10 text-emerald-600',
  closed: 'bg-slate-500/10 text-slate-600',
};
const priorityColor = { low: 'text-emerald-600', medium: 'text-amber-500', high: 'text-red-500' };

function ResponseThread({ ticket, onRefresh }) {
  const { user } = useAuth();
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    try {
      await tickets.respond(ticket.id, reply);
      setReply('');
      onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-4 border-t border-slate-100 dark:border-white/10 pt-4 space-y-3">
      {ticket.responses?.length > 0 ? (
        ticket.responses.map((r) => (
          <div
            key={r.id}
            className={`flex gap-3 ${r.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className="w-8 h-8 flex-shrink-0 rounded-full bg-hero-gradient grid place-items-center text-white text-xs font-bold">
              {r.author?.[0]?.toUpperCase()}
            </div>
            <div
              className={`max-w-sm px-4 py-2.5 rounded-2xl text-sm ${
                r.role === 'user'
                  ? 'bg-brand-500 text-white rounded-tr-none'
                  : 'bg-slate-100 dark:bg-white/10 rounded-tl-none'
              }`}
            >
              <div className="font-semibold text-xs mb-1 opacity-70">{r.author} · {r.role}</div>
              {r.message}
              <div className="text-xs mt-1 opacity-50">{new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-sm text-slate-400 text-center">No replies yet. Our support team will respond soon.</p>
      )}

      {/* Only allow reply if ticket not closed */}
      {ticket.status !== 'closed' && (
        <form onSubmit={send} className="flex gap-2 pt-2">
          <input
            className="input flex-1"
            placeholder="Write a message…"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          <button type="submit" disabled={busy || !reply.trim()} className="btn-primary px-4 disabled:opacity-50">
            <FiSend />
          </button>
        </form>
      )}
    </div>
  );
}

export default function MyTickets() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ subject: '', issue: '', priority: 'medium' });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const load = () => tickets.mine().then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('screenshot', file);
      const t = await tickets.create(fd);
      toast.success('Ticket submitted');
      setForm({ subject: '', issue: '', priority: 'medium' });
      setFile(null);
      setExpanded(t.id);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      {/* Raise ticket form — left col */}
      <div className="lg:col-span-2">
        <div className="card sticky top-4">
          <h3 className="text-xl font-bold mb-4">Raise a ticket</h3>
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                className="input"
                placeholder="Brief summary of your issue"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                className="input"
                rows={4}
                placeholder="Describe the issue in detail…"
                required
                value={form.issue}
                onChange={(e) => setForm({ ...form, issue: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                className="input"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                <FiPaperclip /> Screenshot (optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0])}
                className="text-sm w-full"
              />
            </div>
            <button disabled={busy} className="btn-primary w-full">
              {busy ? 'Submitting…' : 'Submit ticket'}
            </button>
          </form>
        </div>
      </div>

      {/* Ticket list — right col */}
      <div className="lg:col-span-3">
        <h3 className="text-xl font-bold mb-4">My tickets ({list.length})</h3>
        {list.length === 0 ? (
          <div className="card text-slate-500 text-center py-10">No tickets yet.</div>
        ) : (
          <div className="space-y-3">
            {list.map((t) => (
              <motion.div key={t.id} layout className="card">
                <button
                  className="w-full text-left"
                  onClick={() => setExpanded(expanded === t.id ? null : t.id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="font-semibold">{t.subject}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>
                        {t.status.replace('_', ' ')}
                      </span>
                      {expanded === t.id ? <FiChevronUp className="text-slate-400" /> : <FiChevronDown className="text-slate-400" />}
                    </div>
                  </div>
                  <div className="text-sm text-slate-500 mt-1 line-clamp-2">{t.issue}</div>
                  <div className="flex gap-3 mt-2 text-xs text-slate-400">
                    <span className={priorityColor[t.priority]}>{t.priority} priority</span>
                    <span>{new Date(t.created_at).toLocaleDateString()}</span>
                    {t.responses?.length > 0 && (
                      <span className="text-brand-500">{t.responses.length} repl{t.responses.length === 1 ? 'y' : 'ies'}</span>
                    )}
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
                      <ResponseThread ticket={t} onRefresh={load} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
