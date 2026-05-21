import { supabase } from '../supabase/client.js';
import { sendMail } from '../services/mailService.js';
import { ticketRaised, ticketReply } from '../services/emailTemplates.js';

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

  // Send confirmation email
  const { data: u } = await supabase.from('users').select('email').eq('id', req.user.id).single();
  if (u) {
    sendMail({
      to: u.email,
      subject: 'BookFlow — Ticket received',
      html: ticketRaised({ subject, priority, ticketId: data.id }),
    }).catch((e) => console.error('mail failed', e.message));
  }

  res.status(201).json(data);
};

export const addResponse = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) return res.status(400).json({ message: 'Message required' });

    const { data: ticket, error: tErr } = await supabase
      .from('tickets')
      .select('*, users(name, email)')
      .eq('id', req.params.id)
      .single();
    if (tErr || !ticket) return res.status(404).json({ message: 'Ticket not found' });

    const newResponse = {
      id: crypto.randomUUID(),
      author: req.user.name,
      role: req.user.role,
      message,
      created_at: new Date().toISOString(),
    };
    const updated = [...(ticket.responses || []), newResponse];

    const { data, error } = await supabase
      .from('tickets')
      .update({ responses: updated, status: 'in_progress', updated_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) return res.status(500).json({ message: error.message });

    // Email the user when admin/support replies
    if (req.user.role !== 'user' && ticket.users?.email) {
      sendMail({
        to: ticket.users.email,
        subject: `BookFlow — Reply on your ticket: ${ticket.subject}`,
        html: ticketReply({ subject: ticket.subject, replyText: message, agentName: req.user.name }),
      }).catch((e) => console.error('mail failed', e.message));
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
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
