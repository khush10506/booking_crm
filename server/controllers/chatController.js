/**
 * BookFlow AI Chat Controller
 * Pure local FAQ matching — NO external API calls.
 * Groq is intentionally removed to eliminate all network-dependent failures.
 */
import faqData from '../data/faqData.js';

// ── Per-user session (last 8 messages, for context display only) ─────────────
const sessions = new Map();

// ── Rate limiting: max 30 messages per user per 10 minutes ──────────────────
const rateLimits = new Map();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 30;

function checkRateLimit(userId) {
  const now = Date.now();
  const entry = rateLimits.get(userId);
  if (!entry || now > entry.reset) {
    rateLimits.set(userId, { count: 1, reset: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX) return true;
  entry.count++;
  return false;
}

// ── Normalize text for matching ──────────────────────────────────────────────
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ') // strip punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

// Common stop words — excluded from single-word scoring to prevent false positives
const STOP_WORDS = new Set([
  'a','an','the','is','are','was','were','be','been','being',
  'do','does','did','have','has','had','will','would','could','should','may','might',
  'what','which','who','how','when','where','why','can','i','me','my','we','you','your',
  'it','its','this','that','these','those','of','in','on','at','to','for','with','by',
  'and','or','but','not','no','yes','any','all','about','just','get','make','like',
]);

// ── Keyword scorer ───────────────────────────────────────────────────────────
// Returns { entry, score } for the best FAQ match, or null if no match.
function findBestMatch(userMessage) {
  const msg = normalize(userMessage);
  const words = new Set(msg.split(' '));

  let bestEntry = null;
  let bestScore = 0;

  for (const entry of faqData) {
    let score = 0;

    for (const kw of entry.keywords) {
      const kwNorm = normalize(kw);

      // Exact phrase match scores highest (weight = phrase word count + 2 bonus)
      if (msg.includes(kwNorm)) {
        score += kwNorm.split(' ').length + 2;
        continue;
      }

      // Individual word overlap — skip stop words to avoid false positives
      for (const kwWord of kwNorm.split(' ')) {
        if (kwWord.length > 3 && !STOP_WORDS.has(kwWord) && words.has(kwWord)) {
          score += 1;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  // Require score >= 2 to reduce false positives on off-topic queries
  return bestScore >= 2 ? { entry: bestEntry, score: bestScore } : null;
}

// ── Off-topic guard (runs ONLY when FAQ matching fails) ──────────────────────
// Returns true if the message is clearly off-topic (not booking-related at all).
const BOOKING_WORDS = new Set([
  'book', 'booking', 'appoint', 'appointment', 'schedule', 'service', 'services',
  'pay', 'payment', 'price', 'pricing', 'cost', 'fee', 'free', 'charge',
  'refund', 'cancel', 'cancellation', 'reschedule', 'slot', 'time', 'date',
  'medical', 'doctor', 'consult', 'legal', 'tutor', 'tutoring', 'design',
  'career', 'fitness', 'finance', 'financial', 'business', 'technical',
  'coupon', 'discount', 'offer', 'promo', 'meet', 'google', 'calendar',
  'razorpay', 'upi', 'invoice', 'session', 'specialist', 'support',
  'ticket', 'help', 'account', 'profile', 'login', 'signup', 'register',
  'notification', 'alert', 'reminder', 'password',
]);

function isOffTopic(message) {
  const words = normalize(message).split(' ');
  return !words.some((w) => BOOKING_WORDS.has(w) || [...BOOKING_WORDS].some((bw) => w.includes(bw)));
}

// ── Fallback message ─────────────────────────────────────────────────────────
const FALLBACK =
  `I can only help with BookFlow-related questions. Here's what I can answer:

• 📅 How to book an appointment
• 🆓 Which services are free
• 💰 Service prices & discounts
• 💳 Payment methods
• 🔄 Refund & cancellation policy
• 📆 Rescheduling appointments
• 🩺 Available medical specialties
• 🎫 Coupon codes
• 📞 Support & contact info

Try one of the suggestions above, or contact **support@bookflow.app**.`;

const OFF_TOPIC_MSG =
  'Please ask questions related to appointments, services, pricing, or platform support. 😊';

// ── Main handler ──────────────────────────────────────────────────────────────
export const chatWithAI = (req, res) => {
  const { message } = req.body;

  // ── Validate ──────────────────────────────────────────────────────────────
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ reply: 'Please enter a message.' });
  }
  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return res.status(400).json({ reply: 'Please enter a message.' });
  }
  if (trimmed.length > 500) {
    return res.status(400).json({ reply: 'Message too long. Please keep it under 500 characters.' });
  }

  const userId = req.user?.id ?? 'anonymous';

  // ── Rate limit ────────────────────────────────────────────────────────────
  if (checkRateLimit(userId)) {
    return res.status(429).json({
      reply: "You're sending messages too quickly. Please wait a moment and try again.",
    });
  }

  // ── Session history ───────────────────────────────────────────────────────
  if (!sessions.has(userId)) sessions.set(userId, []);
  const history = sessions.get(userId);
  history.push({ role: 'user', content: trimmed });
  if (history.length > 8) history.splice(0, history.length - 8);

  // ── FAQ match ─────────────────────────────────────────────────────────────
  const match = findBestMatch(trimmed);

  if (match) {
    const reply = match.entry.answer;
    history.push({ role: 'assistant', content: reply });
    return res.json({ reply, source: 'faq', matched: match.entry.question });
  }

  // ── Off-topic guard ───────────────────────────────────────────────────────
  if (isOffTopic(trimmed)) {
    history.push({ role: 'assistant', content: OFF_TOPIC_MSG });
    return res.json({ reply: OFF_TOPIC_MSG, source: 'guard' });
  }

  // ── No match but booking-related — show helpful menu ─────────────────────
  history.push({ role: 'assistant', content: FALLBACK });
  res.json({ reply: FALLBACK, source: 'fallback' });
};

export const clearChat = (req, res) => {
  const userId = req.user?.id ?? 'anonymous';
  sessions.delete(userId);
  res.json({ message: 'Session cleared' });
};
