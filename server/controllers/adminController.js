import { supabase } from '../supabase/client.js';

export const stats = async (req, res) => {
  try {
    const [
      { count: users },
      { count: appointments },
      { count: openTickets },
      { data: payments },
      { data: byCat },
      { data: paymentRows },
    ] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('appointments').select('*', { count: 'exact', head: true }),
      supabase.from('tickets').select('*', { count: 'exact', head: true }).in('status', ['open', 'in_progress']),
      supabase.from('payments').select('amount').eq('payment_status', 'paid'),
      supabase.from('appointments').select('category'),
      supabase.from('payments').select('amount, payment_status, created_at'),
    ]);

    const revenue = (payments || []).reduce((sum, p) => sum + (p.amount || 0), 0);

    // Appointments by category
    const catMap = {};
    (byCat || []).forEach((r) => (catMap[r.category] = (catMap[r.category] || 0) + 1));
    const byCategory = Object.entries(catMap)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    // Revenue by day (last 14 days)
    const dayMap = {};
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      dayMap[d.toISOString().slice(0, 10)] = 0;
    }
    (paymentRows || [])
      .filter((p) => p.payment_status === 'paid')
      .forEach((p) => {
        const day = p.created_at?.slice(0, 10);
        if (day && dayMap[day] !== undefined) dayMap[day] += p.amount || 0;
      });
    const revenueByDay = Object.entries(dayMap).map(([date, amount]) => ({
      date: date.slice(5), // MM-DD
      amount,
    }));

    // Payment status breakdown
    const statusMap = { paid: 0, pending: 0, failed: 0, refunded: 0 };
    (paymentRows || []).forEach((p) => {
      if (statusMap[p.payment_status] !== undefined) statusMap[p.payment_status]++;
    });
    const paymentStatus = Object.entries(statusMap).map(([status, count]) => ({ status, count }));

    res.json({
      users: users || 0,
      appointments: appointments || 0,
      openTickets: openTickets || 0,
      revenue,
      byCategory,
      revenueByDay,
      paymentStatus,
    });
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
