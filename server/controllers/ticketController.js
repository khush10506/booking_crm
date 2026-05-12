import { supabase } from '../supabase/client.js';

export const createTicket = async (req, res) => {
  const { subject, issue, priority } = req.body;
  const { data, error } = await supabase
    .from('tickets')
    .insert({
      user_id: req.user.id,
      subject,
      issue,
      priority,
      screenshot: req.file ? `/uploads/${req.file.filename}` : null,
    })
    .select()
    .single();
  if (error) return res.status(500).json({ message: error.message });
  res.status(201).json(data);
};

export const myTickets = async (req, res) => {
  const { data, error } = await supabase
    .from('tickets')
    .select('*')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const allTickets = async (req, res) => {
  const { data, error } = await supabase
    .from('tickets')
    .select('*, users(name, email)')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const updateTicket = async (req, res) => {
  const { data, error } = await supabase
    .from('tickets')
    .update({ ...req.body, updated_at: new Date().toISOString() })
    .eq('id', req.params.id)
    .select()
    .single();
  if (error) return res.status(error.code === 'PGRST116' ? 404 : 500).json({ message: error.message });
  res.json(data);
};
