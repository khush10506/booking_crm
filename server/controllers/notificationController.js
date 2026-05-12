import { supabase } from '../supabase/client.js';

export const myNotifications = async (req, res) => {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const markRead = async (req, res) => {
  const { data, error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', req.params.id)
    .eq('user_id', req.user.id)
    .select()
    .single();
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

export const markAllRead = async (req, res) => {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('user_id', req.user.id)
    .eq('read', false);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ ok: true });
};

export const pushNotification = async ({ io, userId, title, message, type = 'system' }) => {
  const { data, error } = await supabase
    .from('notifications')
    .insert({ user_id: userId, title, message, type })
    .select()
    .single();
  if (error) {
    console.error('notification insert failed', error);
    return null;
  }
  if (io) io.to(`user:${userId}`).emit('notification', data);
  return data;
};
