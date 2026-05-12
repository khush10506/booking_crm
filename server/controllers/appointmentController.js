import { supabase } from '../supabase/client.js';

const FEES = { medical: 1, career: 600, technical: 500, fitness: 700, tutoring: 400 };

export const createAppointment = async (req, res) => {
  try {
    const { category, mode, date, time, notes, name, email, phone } = req.body;
    if (!FEES[category]) return res.status(400).json({ message: 'Invalid category' });

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        user_id: req.user.id,
        name: name || req.user.name,
        email: email || req.user.email,
        phone,
        category,
        mode,
        date,
        time,
        notes,
        fee: FEES[category],
      })
      .select()
      .single();

    if (error) return res.status(500).json({ message: error.message });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const myAppointments = async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const allAppointments = async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*, users(name, email)')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const updateStatus = async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .update({ status: req.body.status, updated_at: new Date().toISOString() })
    .eq('id', req.params.id)
    .select()
    .single();
  if (error) return res.status(error.code === 'PGRST116' ? 404 : 500).json({ message: error.message });
  res.json(data);
};
