import { useEffect, useState } from 'react';
import { payments } from '../services/endpoints';

export default function MyPayments() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    payments.mine().then(setList).finally(() => setLoading(false));
  }, []);

  const total = list.filter((p) => p.payment_status === 'paid').reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Payment History</h2>
      <div className="card mb-6">
        <div className="text-sm text-slate-500">Total paid</div>
        <div className="text-3xl font-bold">₹{total}</div>
      </div>
      <div className="card overflow-x-auto">
        {loading ? (
          'Loading…'
        ) : list.length === 0 ? (
          <div className="text-slate-500 text-center py-6">No payments yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500 border-b border-slate-200 dark:border-white/10">
              <tr><th className="py-2">Date</th><th>Category</th><th>Amount</th><th>Status</th><th>Order ID</th></tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 dark:border-white/5">
                  <td className="py-3">{new Date(p.created_at).toLocaleString()}</td>
                  <td className="capitalize">{p.appointments?.category || '—'}</td>
                  <td>₹{p.amount}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.payment_status === 'paid' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
                      {p.payment_status}
                    </span>
                  </td>
                  <td className="text-xs font-mono">{p.razorpay_order_id?.slice(-10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
