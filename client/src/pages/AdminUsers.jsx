import { useEffect, useState } from 'react';
import { admin } from '../services/endpoints';

export default function AdminUsers() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  useEffect(() => { admin.users().then(setList).catch(() => {}); }, []);

  const filtered = list.filter(
    (u) => u.name?.toLowerCase().includes(q.toLowerCase()) || u.email?.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Users</h2>
        <input className="input max-w-xs" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-white/10">
            <tr><th className="py-2">Name</th><th>Email</th><th>Role</th><th>Phone</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-slate-100 dark:border-white/5">
                <td className="py-3 font-medium">{u.name}</td>
                <td>{u.email}</td>
                <td><span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600 capitalize">{u.role}</span></td>
                <td>{u.phone || '—'}</td>
                <td>{new Date(u.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
