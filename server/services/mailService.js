import nodemailer from 'nodemailer';

let cachedTransport;
const getTransport = () => {
  if (cachedTransport) return cachedTransport;
  cachedTransport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return cachedTransport;
};

export const sendMail = async ({ to, subject, html }) => {
  if (!process.env.SMTP_USER) {
    console.log('[mail-skip]', subject, '→', to);
    return;
  }
  await getTransport().sendMail({ from: process.env.SMTP_FROM, to, subject, html });
};
