import { supabase } from '../supabase/client.js';

export const stats = async (req, res) => {
  try {
    const [{ count: users }, { count: appointments }, { count: openTickets }, { data: payments }, { data: byCat }] =
      await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('appointments').select('*', { count: 'exact', head: true }),
        supabase
          .from('tickets')
          .select('*', { count: 'exact', head: true })
          .in('status', ['open', 'in_progress']),
        supabase.from('payments').select('amount').eq('payment_status', 'paid'),
        supabase.from('appointments').select('category'),
      ]);

    const revenue = (payments || []).reduce((sum, p) => sum + (p.amount || 0), 0);
    const catMap = {};
    (byCat || []).forEach((r) => (catMap[r.category] = (catMap[r.category] || 0) + 1));
    const byCategory = Object.entries(catMap)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    res.json({ users: users || 0, appointments: appointments || 0, openTickets: openTickets || 0, revenue, byCategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listUsers = async (req, res) => {
  const { data, error } = await supabase
    .from('users')
    .select('id, name, email, role, phone, created_at')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};
