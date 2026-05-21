/**
 * Centralized FAQ dataset for BookFlow AI assistant.
 * Each entry has a keywords array (for matching), a canonical question, and the answer.
 * Keywords are lowercase. Matching is additive — more keyword hits = higher score.
 */

export const faqData = [
  // ── Booking process ──────────────────────────────────────────────────────
  {
    keywords: ['book', 'appointment', 'schedule', 'how to book', 'steps', 'process', 'make appointment', 'create appointment'],
    question: 'How do I book an appointment?',
    answer: `Booking takes under 2 minutes:
1. Log in and click "Book Appointment" in the dashboard sidebar.
2. Select a service category (Medical, Career, Technical, etc.).
3. Choose Online (Google Meet) or In-Person.
4. Pick a date and available time slot.
5. Fill in your contact details.
6. Pay via Razorpay (free services skip this step).
7. You'll receive a confirmation email instantly.`,
  },
  {
    keywords: ['step', 'wizard', 'flow', 'booking steps', 'how does booking work'],
    question: 'What is the booking flow?',
    answer: 'The booking wizard has 5 steps: (1) Choose Service → (2) Select Mode → (3) Pick Date & Time → (4) Enter Details → (5) Review & Confirm. Free services are confirmed immediately without payment.',
  },

  // ── Services & pricing ───────────────────────────────────────────────────
  {
    keywords: ['services', 'available', 'categories', 'what services', 'list', 'offerings', 'what can i book', 'consult'],
    question: 'What services are available on BookFlow?',
    answer: `BookFlow offers 9 consultation categories:
• Medical Consultation — ₹299 (Dermat, Ortho, Cardio, GP, etc.)
• Career Counselling — ₹349
• Technical Support — ₹249
• Fitness Consultation — ₹299
• Tutoring Session — FREE ✅
• Business Consultation — ₹349
• Design Consultation — FREE ✅
• Legal Consultation — FREE ✅
• Financial Planning — ₹299`,
  },
  {
    keywords: ['price', 'pricing', 'cost', 'fee', 'charges', 'how much', 'rate', 'amount'],
    question: 'What are the service prices?',
    answer: `Current prices:
• Medical — ₹299
• Career — ₹349
• Technical — ₹249
• Fitness — ₹299
• Tutoring — FREE
• Business — ₹349
• Design — FREE
• Legal — FREE
• Financial — ₹299
Use coupon BOOK20 for 20% off any paid service.`,
  },

  // ── Free services ────────────────────────────────────────────────────────
  {
    keywords: ['free', 'no charge', 'zero', 'cost nothing', 'which are free', 'free service', 'free session', 'free consultation', 'which services are free', 'services are free', 'free services', '100% free', 'no payment', 'without payment'],
    question: 'Which services are completely free?',
    answer: `Three services on BookFlow are 100% FREE — no payment, no card required:
• 📚 Tutoring Session (60 min) — Student Favorite
• 🎨 Design Consultation (45 min) — UI/UX, Logo, Branding & more
• ⚖️ Legal Consultation (30 min) — Property, Corporate, Family Law & more
Just select the service, choose your slot, and you're confirmed instantly.`,
  },
  {
    keywords: ['tutoring', 'tutor', 'academic', 'study', 'math', 'science', 'coding help', 'english', 'tuition'],
    question: 'Is Tutoring free? What subjects are covered?',
    answer: `Yes! Tutoring Session is completely FREE on BookFlow.
Duration: 60 minutes | Mode: Online or In-Person
Subjects available:
• Mathematics
• Science
• Coding / Programming
• English
• Aptitude & Reasoning
• Spoken English
Book anytime — no payment required.`,
  },
  {
    keywords: ['design', 'designer', 'ui', 'ux', 'logo', 'branding', 'graphic', 'social media', 'portfolio design'],
    question: 'Is Design Consultation free? What types are available?',
    answer: `Yes! Design Consultation is completely FREE.
Duration: 45 minutes
Available specialties:
• UI/UX Design
• Logo Design
• Branding & Identity
• Social Media Design
• Portfolio Design
Book directly from the Book Appointment section.`,
  },
  {
    keywords: ['legal', 'lawyer', 'law', 'attorney', 'legal advice', 'property law', 'corporate', 'family law', 'documentation'],
    question: 'Is Legal Consultation free? What legal topics are covered?',
    answer: `Yes! Legal Consultation is completely FREE.
Duration: 30 minutes
Legal specialties available:
• Property Law
• Corporate Law
• Family Law
• Document Review & Drafting
• General Legal Advice
Our consultants are qualified lawyers. Book from the dashboard now.`,
  },

  // ── Medical sub-categories ───────────────────────────────────────────────
  {
    keywords: ['medical', 'doctor', 'physician', 'health', 'specialist', 'hospital', 'clinic', 'medicine'],
    question: 'What medical specialties are available?',
    answer: `Medical Consultation is priced at ₹299 per session (30 min).
Available specialists:
• 🩺 General Physician — fever, infections, checkups
• 🧴 Dermatology — skin, hair & nail conditions
• 🦴 Orthopaedics — bones, joints & sports injuries
• ❤️ Cardiology — heart health & blood pressure
• 🌸 Gynaecology — women's reproductive health
• 👶 Paediatrics — children's health (0–18 yrs)
• 🧠 Neurology — brain & nervous system
Select your specialist after choosing Medical Consultation.`,
  },
  {
    keywords: ['dermat', 'dermatology', 'skin', 'acne', 'hair fall'],
    question: 'Can I consult a dermatologist?',
    answer: 'Yes! Dermatology is available under Medical Consultation at ₹299 (30 min). Select Medical → Dermatology when booking.',
  },
  {
    keywords: ['ortho', 'orthopaedics', 'bone', 'joint', 'fracture', 'spine', 'knee'],
    question: 'Can I consult an orthopaedic specialist?',
    answer: 'Yes! Orthopaedics is available under Medical Consultation at ₹299 (30 min). Select Medical → Orthopaedics when booking.',
  },
  {
    keywords: ['cardio', 'cardiology', 'heart', 'bp', 'blood pressure', 'cardiac'],
    question: 'Can I consult a cardiologist?',
    answer: 'Yes! Cardiology is available under Medical Consultation at ₹299 (30 min). Select Medical → Cardiology when booking.',
  },
  {
    keywords: ['neuro', 'neurology', 'brain', 'headache', 'migraine', 'nervous'],
    question: 'Can I consult a neurologist?',
    answer: 'Yes! Neurology is available under Medical Consultation at ₹299 (30 min). Select Medical → Neurology when booking.',
  },
  {
    keywords: ['paed', 'paediatric', 'child', 'children', 'baby', 'kid'],
    question: 'Is paediatric consultation available?',
    answer: 'Yes! Paediatrics (for children aged 0–18) is available under Medical Consultation at ₹299 (30 min). Select Medical → Paediatrics when booking.',
  },

  // ── Payment ──────────────────────────────────────────────────────────────
  {
    keywords: ['pay', 'payment', 'how to pay', 'payment method', 'razorpay', 'upi', 'card', 'net banking', 'wallet'],
    question: 'How do I make a payment?',
    answer: `All payments are processed through Razorpay — 100% secure.
Accepted payment methods:
• Credit / Debit Cards (Visa, Mastercard, RuPay)
• UPI (GPay, PhonePe, Paytm, any UPI ID)
• Net Banking (all major banks)
• Wallets (Paytm, Mobikwik, etc.)
Free services (Tutoring, Design, Legal) skip payment entirely.`,
  },
  {
    keywords: ['invoice', 'receipt', 'bill', 'download invoice'],
    question: 'How do I download my invoice?',
    answer: 'Go to Dashboard → Payments. Each paid session has a "Download Invoice" button. Invoices are PDF format and available immediately after payment.',
  },
  {
    keywords: ['secure', 'safe', 'payment security', 'data safe'],
    question: 'Are payments secure on BookFlow?',
    answer: 'Yes. All payments are handled by Razorpay, a PCI-DSS compliant payment gateway. BookFlow never stores your card details. All transactions are encrypted.',
  },

  // ── Coupons & discounts ──────────────────────────────────────────────────
  {
    keywords: ['coupon', 'discount', 'offer', 'promo', 'code', 'voucher', 'deal'],
    question: 'What coupon codes are available?',
    answer: `Active coupon codes:
• BOOK20 — 20% off any booking
• SAVE30 — 30% off (limited time)
• FIRST50 — 50% off for first-time users
Apply the code on the Review step (Step 5) before confirming your booking.`,
  },

  // ── Refund & cancellation ────────────────────────────────────────────────
  {
    keywords: ['refund', 'money back', 'get refund', 'cancel', 'cancellation', 'cancel appointment'],
    question: 'What is the refund and cancellation policy?',
    answer: `BookFlow refund policy:
• Cancel anytime before your appointment → full refund
• Refund processed within 5–7 business days
• Refunds credited back to your original payment method
• No-show (missing appointment without cancellation) → no refund
• Free services (Tutoring, Design, Legal) need no refund

To cancel: go to My Appointments → click Cancel on your session.`,
  },

  // ── Rescheduling ─────────────────────────────────────────────────────────
  {
    keywords: ['reschedule', 'rescheduling', 'change time', 'change date', 'modify appointment', 'postpone', 'shift slot', 'can i reschedule', 'reschedule appointment'],
    question: 'Can I reschedule my appointment?',
    answer: `Yes, rescheduling is allowed up to 2 hours before your appointment.
How to reschedule:
1. Go to Dashboard → My Appointments
2. Click "Reschedule" on your booking
3. Choose a new available date and time
4. Confirm the change
You'll receive an updated confirmation email with the new slot.`,
  },

  // ── Google Meet & Calendar ───────────────────────────────────────────────
  {
    keywords: ['google meet', 'meet link', 'video call', 'online session', 'virtual', 'link', 'join meeting'],
    question: 'How does the Google Meet link work?',
    answer: `For Online sessions, BookFlow auto-generates a Google Meet link.
• The link is sent to your email immediately after booking confirmation
• It also appears in Dashboard → My Appointments
• Works on mobile (Google Meet app) and desktop (browser)
• No download needed for desktop
The link is unique to your appointment and expires after the session.`,
  },
  {
    keywords: ['google calendar', 'calendar sync', 'calendar event', 'add to calendar', 'sync'],
    question: 'Does BookFlow sync with Google Calendar?',
    answer: 'Yes! For free (Medical, Tutoring) sessions, BookFlow automatically creates a Google Calendar event with the appointment details and Meet link. For paid sessions, connect your Google account in Profile → Settings to enable calendar sync.',
  },

  // ── Appointment timings ──────────────────────────────────────────────────
  {
    keywords: ['timing', 'time slot', 'available times', 'when', 'hours', 'working hours', 'slot'],
    question: 'What are the available appointment timings?',
    answer: `Available booking slots (all days):
09:00 AM, 10:00 AM, 11:00 AM, 12:00 PM,
01:00 PM, 02:00 PM, 03:00 PM, 04:00 PM, 05:00 PM, 06:00 PM
Slots marked as booked are unavailable. Check a different date if your preferred slot is taken.`,
  },
  {
    keywords: ['duration', 'how long', 'session length', 'minutes', 'hours long'],
    question: 'How long are the sessions?',
    answer: `Session durations by service:
• Medical — 30 minutes
• Career Counselling — 45 minutes
• Technical Support — 45 minutes
• Fitness — 30 minutes
• Tutoring — 60 minutes
• Business — 60 minutes
• Design — 45 minutes
• Legal — 30 minutes
• Financial Planning — 45 minutes`,
  },

  // ── Account & profile ────────────────────────────────────────────────────
  {
    keywords: ['account', 'profile', 'edit profile', 'update', 'name', 'phone', 'change email'],
    question: 'How do I update my profile?',
    answer: 'Go to Dashboard → My Profile. You can update your name, phone number, and profile picture. Email changes require contacting support.',
  },
  {
    keywords: ['password', 'change password', 'forgot password', 'reset password'],
    question: 'How do I change my password?',
    answer: 'Go to Dashboard → My Profile → Security tab. Enter your current password and set a new one. Password must be at least 6 characters.',
  },
  {
    keywords: ['notification', 'alerts', 'email alert', 'reminder', 'notify'],
    question: 'How do notifications work?',
    answer: 'BookFlow sends email notifications for: booking confirmation, appointment reminders (24 hrs before), cancellations, and rescheduling. Manage notification preferences in Dashboard → Notifications.',
  },
  {
    keywords: ['signup', 'register', 'create account', 'join'],
    question: 'How do I create an account?',
    answer: 'Click "Get started free" on the homepage or go to /signup. Enter your name, email, and password. No credit card required. You\'ll be logged in immediately after registration.',
  },
  {
    keywords: ['login', 'sign in', 'log in', 'access account'],
    question: 'How do I sign in?',
    answer: 'Go to bookflow.app/login, enter your email and password. After login you\'re redirected to your dashboard at /app/overview.',
  },

  // ── Support ──────────────────────────────────────────────────────────────
  {
    keywords: ['support', 'contact', 'help', 'reach', 'email support', 'customer service', 'contact us', 'ticket'],
    question: 'How do I contact support?',
    answer: `BookFlow support options:
• Raise a ticket: Dashboard → Support → New Ticket
• Email: support@bookflow.app
• Support hours: Monday–Saturday, 9:00 AM – 6:00 PM IST
For urgent issues, email directly with your booking ID.`,
  },
  {
    keywords: ['ticket', 'raise ticket', 'complaint', 'issue', 'problem', 'bug'],
    question: 'How do I raise a support ticket?',
    answer: 'Go to Dashboard → Support (or click the Support link in the sidebar). Click "New Ticket", describe your issue, and submit. You\'ll receive email updates as the ticket is resolved.',
  },
];

export default faqData;
