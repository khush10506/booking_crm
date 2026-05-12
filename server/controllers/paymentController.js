import crypto from 'crypto';
import Razorpay from 'razorpay';
import { supabase } from '../supabase/client.js';
import { createMeetEvent } from '../services/googleService.js';
import { sendMail } from '../services/mailService.js';
import { pushNotification } from './notificationController.js';

const getInstance = () =>
  new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

export const createOrder = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const { data: appt, error: aErr } = await supabase
      .from('appointments')
      .select('id, fee')
      .eq('id', appointmentId)
      .single();
    if (aErr || !appt) return res.status(404).json({ message: 'Appointment not found' });

    const order = await getInstance().orders.create({
      amount: appt.fee * 100,
      currency: 'INR',
      receipt: `appt_${appt.id}`.slice(0, 40),
    });

    const { error } = await supabase.from('payments').insert({
      appointment_id: appt.id,
      user_id: req.user.id,
      razorpay_order_id: order.id,
      amount: appt.fee,
    });
    if (error) return res.status(500).json({ message: error.message });

    res.json({ order, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const buildStartEnd = (date, time) => {
  // date: 'YYYY-MM-DD', time: 'HH:mm'
  const start = new Date(`${date}T${time}:00`);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  return { startISO: start.toISOString(), endISO: end.toISOString() };
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, appointmentId } = req.body;
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');
    if (expected !== razorpay_signature) {
      return res.status(400).json({ message: 'Invalid signature' });
    }

    await supabase
      .from('payments')
      .update({ razorpay_payment_id, razorpay_signature, payment_status: 'paid' })
      .eq('razorpay_order_id', razorpay_order_id);

    const { data: appt } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', appointmentId)
      .single();

    let meetLink = '';
    let calendarEventId = '';

    if (appt) {
      // Try to create Meet/Calendar event if user has connected Google
      const { data: u } = await supabase
        .from('users')
        .select('google_refresh_token, email, name')
        .eq('id', appt.user_id)
        .single();

      if (u?.google_refresh_token) {
        try {
          const { startISO, endISO } = buildStartEnd(appt.date, appt.time);
          const event = await createMeetEvent({
            refreshToken: u.google_refresh_token,
            summary: `BookFlow — ${appt.category} (${appt.mode})`,
            description: appt.notes || '',
            startISO,
            endISO,
            attendees: [u.email],
            withMeet: appt.mode === 'online',
          });
          meetLink = event.meetLink;
          calendarEventId = event.eventId;
        } catch (e) {
          console.error('Calendar event creation failed', e.message);
        }
      }

      await supabase
        .from('appointments')
        .update({
          payment_status: 'paid',
          status: 'confirmed',
          meet_link: meetLink,
          calendar_event_id: calendarEventId,
          updated_at: new Date().toISOString(),
        })
        .eq('id', appointmentId);

      const io = req.app.get('io');
      await pushNotification({
        io,
        userId: appt.user_id,
        title: 'Appointment confirmed',
        message: `Your ${appt.category} session on ${appt.date} at ${appt.time} is confirmed.`,
        type: 'booking',
      });

      sendMail({
        to: appt.email,
        subject: 'BookFlow — Appointment confirmed',
        html: `
          <h2>Your appointment is confirmed ✅</h2>
          <p><strong>Category:</strong> ${appt.category}</p>
          <p><strong>Mode:</strong> ${appt.mode}</p>
          <p><strong>Date / Time:</strong> ${appt.date} at ${appt.time}</p>
          ${meetLink ? `<p><strong>Google Meet:</strong> <a href="${meetLink}">${meetLink}</a></p>` : ''}
          <p>Thanks for booking with BookFlow.</p>`,
      }).catch((e) => console.error('mail failed', e.message));
    }

    res.json({ success: true, meetLink, calendarEventId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const myPayments = async (req, res) => {
  const { data, error } = await supabase
    .from('payments')
    .select('*, appointments(*)')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};
