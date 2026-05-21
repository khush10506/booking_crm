import { supabase } from '../supabase/client.js';
import { pushNotification } from './notificationController.js';
import { sendMail } from '../services/mailService.js';
import { appointmentConfirmedFree } from '../services/emailTemplates.js';
import { createMeetEvent } from '../services/googleService.js';

const FEES = {
  // Medical sub-categories — all free
  medical: 0, dermatology: 0, orthopaedics: 0, cardiology: 0,
  gynaecology: 0, paediatrics: 0, neurology: 0, general: 0,
  // Other services
  career: 299, technical: 249, fitness: 349, tutoring: 0,
  business: 349, design: 299, legal: 299, financial: 249,
};
const VALID_CATEGORIES = Object.keys(FEES);

export const bookedSlots = async (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ message: 'date query param required' });
  const { data, error } = await supabase
    .from('appointments')
    .select('time')
    .eq('date', date)
    .not('status', 'eq', 'cancelled');
  if (error) return res.status(500).json({ message: error.message });
  res.json(data.map((r) => r.time));
};

export const createAppointment = async (req, res) => {
  try {
    const { category, mode, date, time, notes, name, email, phone } = req.body;

    // Fix: use includes() so medical (fee=0) is not rejected
    if (!VALID_CATEGORIES.includes(category)) return res.status(400).json({ message: 'Invalid category' });

    // Conflict check — same date+time already booked (not cancelled)
    const { data: conflict } = await supabase
      .from('appointments')
      .select('id')
      .eq('date', date)
      .eq('time', time)
      .not('status', 'eq', 'cancelled')
      .maybeSingle();
    if (conflict) return res.status(409).json({ message: 'This time slot is already booked. Please choose another.' });

    const fee = FEES[category];
    const isFree = fee === 0;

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
        fee,
        status: isFree ? 'confirmed' : 'pending',
        payment_status: isFree ? 'paid' : 'pending',
      })
      .select()
      .single();

    if (error) return res.status(500).json({ message: error.message });

    if (isFree) {
      // Try to create Google Calendar event (and Meet link if online)
      let meetLink = '';
      let calendarEventId = '';
      try {
        // Get user's google refresh token if they connected Google
        const { data: userData } = await supabase
          .from('users')
          .select('google_refresh_token')
          .eq('id', req.user.id)
          .single();

        if (userData?.google_refresh_token) {
          const startISO = new Date(`${date}T${time}:00`).toISOString();
          const endISO = new Date(new Date(`${date}T${time}:00`).getTime() + 30 * 60000).toISOString();
          const eventResult = await createMeetEvent({
            refreshToken: userData.google_refresh_token,
            summary: `BookFlow — ${category} consultation`,
            description: notes || `${mode} consultation booked via BookFlow`,
            startISO,
            endISO,
            attendees: [data.email],
            withMeet: mode === 'online',
          });
          meetLink = eventResult.meetLink;
          calendarEventId = eventResult.eventId;

          // Save meet link and event id back to appointment
          await supabase
            .from('appointments')
            .update({ meet_link: meetLink, calendar_event_id: calendarEventId })
            .eq('id', data.id);

          data.meet_link = meetLink;
          data.calendar_event_id = calendarEventId;
        }
      } catch (calErr) {
        console.error('Google Calendar error (non-fatal):', calErr.message);
      }

      // Push real-time notification
      const io = req.app.get('io');
      await pushNotification({
        io,
        userId: req.user.id,
        title: 'Appointment confirmed',
        message: `Your free ${category} consultation on ${date} at ${time} is confirmed.${meetLink ? ' Google Meet link sent to your email.' : ''}`,
        type: 'booking',
      });

      // Send confirmation email
      sendMail({
        to: data.email,
        subject: 'BookFlow — Appointment confirmed (Free consultation)',
        html: appointmentConfirmedFree({ category, mode, date, time, meetLink }),
      }).catch((e) => console.error('mail failed', e.message));
    }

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
