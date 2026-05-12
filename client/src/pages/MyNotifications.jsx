import { useEffect, useState } from 'react';
import { notifications } from '../services/endpoints';
import { FiBell, FiCheckCircle } from 'react-icons/fi';

export default function MyNotifications() {
  const [list, setList] = useState([]);

  const load = () => notifications.mine().then(setList);
  useEffect(() => { load(); }, []);

  const markAll = async () => {
    await notifications.markAllRead();
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Notifications</h2>
        <button onClick={markAll} className="btn-ghost"><FiCheckCircle /> Mark all read</button>
      </div>
      <div className="space-y-2">
        {list.length === 0 ? (
          <div className="card text-center text-slate-500">No notifications yet.</div>
        ) : (
          list.map((n) => (
            <div key={n.id} className={`card flex gap-3 ${n.read ? 'opacity-70' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-hero-gradient grid place-items-center text-white"><FiBell /></div>
              <div className="flex-1">
                <div className="font-semibold">{n.title}</div>
                <div className="text-sm text-slate-500">{n.message}</div>
                <div className="text-xs text-slate-400 mt-1">{new Date(n.created_at).toLocaleString()}</div>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-brand-500 mt-2" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
