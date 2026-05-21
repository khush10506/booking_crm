const base = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BookFlow</title>
</head>
<body style="margin:0;padding:0;background:#f4f6fb;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fb;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(79,107,255,.08);">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#4f6bff 0%,#8b5cf6 100%);padding:32px 40px;">
            <h1 style="margin:0;color:#fff;font-size:26px;font-weight:700;letter-spacing:-0.5px;">BookFlow</h1>
            <p style="margin:4px 0 0;color:rgba(255,255,255,.75);font-size:13px;">Smart Appointment Booking</p>
          </td>
        </tr>
        <!-- Body -->
        <tr><td style="padding:36px 40px;">${content}</td></tr>
        <!-- Footer -->
        <tr>
          <td style="background:#f9fafb;padding:20px 40px;border-top:1px solid #e5e7eb;">
            <p style="margin:0;font-size:12px;color:#9ca3af;text-align:center;">
              You received this email because you have an account on BookFlow.<br/>
              &copy; ${new Date().getFullYear()} BookFlow. All rights reserved.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

const badge = (text, color) =>
  `<span style="display:inline-block;padding:3px 12px;border-radius:999px;background:${color}22;color:${color};font-size:12px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;">${text}</span>`;

const row = (label, value) => `
  <tr>
    <td style="padding:8px 0;color:#6b7280;font-size:14px;width:140px;">${label}</td>
    <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${value}</td>
  </tr>`;

const btn = (text, href) => `
  <a href="${href}" style="display:inline-block;margin-top:24px;padding:12px 28px;background:linear-gradient(135deg,#4f6bff,#8b5cf6);color:#fff;border-radius:8px;text-decoration:none;font-weight:600;font-size:15px;">
    ${text}
  </a>`;

// ── Appointment confirmed (free) ──────────────────────────────────────────────
export const appointmentConfirmedFree = ({ category, mode, date, time, meetLink }) =>
  base(`
    <h2 style="margin:0 0 6px;color:#111827;font-size:22px;">Appointment Confirmed ✅</h2>
    <p style="margin:0 0 24px;color:#6b7280;font-size:15px;">Your free consultation has been booked successfully.</p>
    ${badge('Free Consultation', '#10b981')}
    <table cellpadding="0" cellspacing="0" style="margin-top:20px;width:100%;">
      ${row('Category', category.charAt(0).toUpperCase() + category.slice(1))}
      ${row('Mode', mode.charAt(0).toUpperCase() + mode.slice(1))}
      ${row('Date', date)}
      ${row('Time', time)}
      ${row('Fee', 'Free')}
      ${meetLink ? row('Google Meet', `<a href="${meetLink}" style="color:#4f6bff;">${meetLink}</a>`) : ''}
    </table>
    ${meetLink
      ? `<a href="${meetLink}" style="display:inline-block;margin-top:24px;padding:12px 28px;background:linear-gradient(135deg,#4f6bff,#8b5cf6);color:#fff;border-radius:8px;font-weight:600;font-size:14px;text-decoration:none;">Join Google Meet</a>`
      : `<p style="margin:24px 0 0;padding:16px;background:#f0fdf4;border-left:3px solid #10b981;border-radius:4px;font-size:14px;color:#065f46;">No payment required. See you at your session!</p>`
    }
  `);

// ── Appointment confirmed (paid + optional Meet link) ────────────────────────
export const appointmentConfirmedPaid = ({ category, mode, date, time, fee, meetLink }) =>
  base(`
    <h2 style="margin:0 0 6px;color:#111827;font-size:22px;">Payment Successful — You're Booked! 🎉</h2>
    <p style="margin:0 0 24px;color:#6b7280;font-size:15px;">Your appointment is confirmed. Details below.</p>
    ${badge('Confirmed', '#4f6bff')}
    <table cellpadding="0" cellspacing="0" style="margin-top:20px;width:100%;">
      ${row('Category', category.charAt(0).toUpperCase() + category.slice(1))}
      ${row('Mode', mode.charAt(0).toUpperCase() + mode.slice(1))}
      ${row('Date', date)}
      ${row('Time', time)}
      ${row('Amount Paid', `₹${fee}`)}
      ${meetLink ? row('Google Meet', `<a href="${meetLink}" style="color:#4f6bff;">${meetLink}</a>`) : ''}
    </table>
    ${meetLink ? btn('Join Google Meet', meetLink) : ''}
    <p style="margin:24px 0 0;font-size:13px;color:#9ca3af;">
      Add this to your calendar so you don't miss it!
    </p>
  `);

// ── Ticket raised confirmation ───────────────────────────────────────────────
export const ticketRaised = ({ subject, priority, ticketId }) =>
  base(`
    <h2 style="margin:0 0 6px;color:#111827;font-size:22px;">Ticket Received 🎫</h2>
    <p style="margin:0 0 24px;color:#6b7280;font-size:15px;">We've received your support request and will get back to you soon.</p>
    ${badge(priority + ' priority', priority === 'high' ? '#ef4444' : priority === 'medium' ? '#f59e0b' : '#10b981')}
    <table cellpadding="0" cellspacing="0" style="margin-top:20px;width:100%;">
      ${row('Ticket ID', `#${ticketId.slice(0, 8).toUpperCase()}`)}
      ${row('Subject', subject)}
      ${row('Status', 'Open')}
    </table>
    <p style="margin:24px 0 0;padding:16px;background:#eff6ff;border-left:3px solid #4f6bff;border-radius:4px;font-size:14px;color:#1e40af;">
      Our support team typically responds within 24 hours.
    </p>
  `);

// ── Ticket reply from support ────────────────────────────────────────────────
export const ticketReply = ({ subject, replyText, agentName }) =>
  base(`
    <h2 style="margin:0 0 6px;color:#111827;font-size:22px;">New Reply on Your Ticket 💬</h2>
    <p style="margin:0 0 24px;color:#6b7280;font-size:15px;">Support has responded to: <strong>${subject}</strong></p>
    <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:20px;margin-bottom:20px;">
      <p style="margin:0 0 8px;font-size:12px;color:#9ca3af;">Reply from <strong style="color:#374151;">${agentName}</strong></p>
      <p style="margin:0;font-size:15px;color:#111827;line-height:1.6;">${replyText}</p>
    </div>
    <p style="font-size:13px;color:#9ca3af;">Log in to BookFlow to continue the conversation.</p>
  `);
