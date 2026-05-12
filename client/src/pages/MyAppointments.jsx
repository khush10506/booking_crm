import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus, FiVideo, FiMapPin } from 'react-icons/fi';
import { appointments } from '../services/endpoints';

const statusColor = {
  pending: 'bg-amber-500/10 text-amber-600',
  confirmed: 'bg-emerald-500/10 text-emerald-600',
  completed: 'bg-slate-500/10 text-slate-600',
  cancelled: 'bg-red-500/10 text-red-600',
};

export default function MyAppointments() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    appointments.mine().then(setList).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Appointments</h2>
        <Link to="/dashboard/book" className="btn-primary"><FiPlus /> New booking</Link>
      </div>

      {loading ? (
        <div className="card">Loading…</div>
      ) : list.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-slate-500">No appointments yet.</p>
          <Link to="/dashboard/book" className="btn-primary mt-4 inline-flex">Book your first session</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {list.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="card flex flex-col md:flex-row md:items-center gap-4 justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold capitalize">{a.category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[a.status]}`}>{a.status}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${a.payment_status === 'paid' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
                    {a.payment_status}
                  </span>
                </div>
                <div className="text-sm text-slate-500 flex items-center gap-3">
                  {a.mode === 'online' ? <FiVideo /> : <FiMapPin />}
                  <span>{a.mode}</span>
                  <span>·</span>
                  <span>{a.date} at {a.time}</span>
                  <span>·</span>
                  <span>₹{a.fee}</span>
                </div>
                {a.notes && <div className="text-sm mt-2 text-slate-600 dark:text-slate-400">{a.notes}</div>}
              </div>
              {a.meet_link && (
                <a href={a.meet_link} target="_blank" rel="noreferrer" className="btn-primary">
                  Join Meet
                </a>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
