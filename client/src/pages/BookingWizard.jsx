import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCheck, FiArrowRight, FiVideo, FiMapPin, FiTag,
  FiClock, FiStar, FiShield, FiLock, FiX, FiCalendar,
  FiUser, FiMail, FiPhone, FiAlertCircle,
} from 'react-icons/fi';
import { appointments, payments } from '../services/endpoints';
import { useRazorpay } from '../hooks/useRazorpay';
import { useAuth } from '../context/AuthContext';

// ── Medical sub-specialties ──────────────────────────────────────────────────
const MEDICAL_SUBS = [
  { key: 'general',      icon: '🩺', title: 'General Physician', desc: 'Fever, infections & checkups'      },
  { key: 'dermatology',  icon: '🧴', title: 'Dermatology',        desc: 'Skin, hair & nail conditions'      },
  { key: 'orthopaedics', icon: '🦴', title: 'Orthopaedics',       desc: 'Bones, joints & sports injuries'   },
  { key: 'cardiology',   icon: '❤️', title: 'Cardiology',         desc: 'Heart health & blood pressure'     },
  { key: 'gynaecology',  icon: '🌸', title: 'Gynaecology',        desc: "Women's health & reproductive care"},
  { key: 'paediatrics',  icon: '👶', title: 'Paediatrics',        desc: 'Child health (0–18 yrs)'           },
  { key: 'neurology',    icon: '🧠', title: 'Neurology',          desc: 'Brain, spine & nervous system'     },
];

// ── Main categories ──────────────────────────────────────────────────────────
const CATEGORIES = [
  { key:'medical',   icon:'🏥', title:'Medical Consultation',  desc:'Choose your specialist',            orig:null, fee:0,   duration:'30 min', stars:4.9, reviews:312, badge:'FREE',        badgeCls:'bg-emerald-50 text-emerald-700 border-emerald-100', hasSubs:true },
  { key:'career',    icon:'💼', title:'Career Counselling',    desc:'Resume, interviews & career growth', orig:499,  fee:299, duration:'45 min', stars:4.8, reviews:245, badge:'40% OFF',     badgeCls:'bg-blue-50 text-blue-700 border-blue-100'          },
  { key:'technical', icon:'💻', title:'Technical Support',     desc:'Code review, debugging & infra',     orig:399,  fee:249, duration:'45 min', stars:4.7, reviews:189, badge:'38% OFF',     badgeCls:'bg-violet-50 text-violet-700 border-violet-100'    },
  { key:'fitness',   icon:'💪', title:'Fitness Consultation',  desc:'Personal trainers & nutrition',      orig:599,  fee:349, duration:'30 min', stars:4.6, reviews:167, badge:'POPULAR',     badgeCls:'bg-orange-50 text-orange-700 border-orange-100'    },
  { key:'tutoring',  icon:'📚', title:'Tutoring Session',      desc:'1-on-1 academic help',               orig:299,  fee:0,   duration:'60 min', stars:4.8, reviews:203, badge:'FREE',        badgeCls:'bg-emerald-50 text-emerald-700 border-emerald-100' },
  { key:'business',  icon:'📊', title:'Business Consultation', desc:'Strategy, growth & operations',      orig:599,  fee:349, duration:'60 min', stars:4.9, reviews:98,  badge:'BEST SELLER', badgeCls:'bg-amber-50 text-amber-700 border-amber-100'       },
  { key:'design',    icon:'🎨', title:'Design Consultation',   desc:'UI/UX, branding & product design',   orig:449,  fee:299, duration:'45 min', stars:4.7, reviews:134, badge:'33% OFF',     badgeCls:'bg-pink-50 text-pink-700 border-pink-100'          },
  { key:'legal',     icon:'⚖️', title:'Legal Consultation',    desc:'Contracts, compliance & rights',     orig:499,  fee:299, duration:'30 min', stars:4.6, reviews:112, badge:'TRUSTED',     badgeCls:'bg-indigo-50 text-indigo-700 border-indigo-100'    },
  { key:'financial', icon:'💰', title:'Financial Planning',    desc:'Investments, savings & tax',         orig:449,  fee:249, duration:'45 min', stars:4.8, reviews:156, badge:'44% OFF',     badgeCls:'bg-teal-50 text-teal-700 border-teal-100'          },
];

const TIMES = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
const STEPS = ['Service', 'Mode', 'Date & Time', 'Details', 'Review'];

const COUPONS = {
  BOOK20:  { pct: 20, label: '20% off your booking'   },
  SAVE30:  { pct: 30, label: '30% off — limited time' },
  FIRST50: { pct: 50, label: '50% off for first-timers'},
};

const slide = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0  },
  exit:    { opacity: 0, x:-30 },
  transition: { duration: 0.22, ease: 'easeOut' },
};

// ── Step bar ──────────────────────────────────────────────────────────────────
function StepBar({ step }) {
  return (
    <div className="flex items-center mb-8">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{
                backgroundColor: i < step ? '#10b981' : i === step ? '#2563eb' : '#f1f5f9',
                color: i <= step ? '#fff' : '#94a3b8',
                boxShadow: i === step ? '0 0 0 4px rgba(37,99,235,.15)' : 'none',
              }}
              transition={{ duration: 0.25 }}
              className="w-9 h-9 rounded-full grid place-items-center text-sm font-semibold border border-slate-200"
              style={{ borderColor: i === step ? 'transparent' : i < step ? 'transparent' : '' }}
            >
              {i < step ? <FiCheck size={14} /> : <span>{i + 1}</span>}
            </motion.div>
            <span className={`text-[10px] font-semibold hidden sm:block transition-colors ${
              i === step ? 'text-blue-600' : i < step ? 'text-emerald-600' : 'text-slate-400'
            }`}>{label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="flex-1 h-0.5 mx-2 rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full bg-emerald-400"
                animate={{ width: i < step ? '100%' : '0%' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Category card ─────────────────────────────────────────────────────────────
function CategoryCard({ cat, selected, onClick }) {
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`text-left p-4 rounded-xl border-2 transition-all duration-200 relative overflow-hidden w-full ${
        selected
          ? 'border-blue-500 bg-blue-50 shadow-sm shadow-blue-100'
          : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'
      }`}>
      <div className="absolute top-3 right-3">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cat.badgeCls}`}>
          {cat.badge}
        </span>
      </div>
      <div className="text-2xl mb-2.5">{cat.icon}</div>
      <div className={`font-semibold text-sm pr-14 mb-0.5 ${selected ? 'text-blue-800' : 'text-slate-800'}`}>
        {cat.title}
      </div>
      <div className="text-xs text-slate-500 mb-2.5 leading-relaxed">{cat.desc}</div>
      <div className="flex items-center gap-1.5 mb-2.5 text-xs text-slate-400">
        <FiStar size={10} className="text-amber-400 fill-amber-400" />
        <span className="font-semibold text-slate-600">{cat.stars}</span>
        <span>({cat.reviews})</span>
        <span className="ml-1 flex items-center gap-0.5"><FiClock size={9}/> {cat.duration}</span>
      </div>
      <div className="flex items-center gap-2">
        {cat.orig && <span className="text-xs text-slate-400 line-through">₹{cat.orig}</span>}
        <span className={`text-base font-bold ${cat.fee === 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
          {cat.fee === 0 ? 'Free' : `₹${cat.fee}`}
        </span>
        {cat.orig && (
          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full">
            Save ₹{cat.orig - cat.fee}
          </span>
        )}
      </div>
      {selected && (
        <div className="absolute top-3 left-3 w-5 h-5 rounded-full bg-blue-600 grid place-items-center">
          <FiCheck size={10} className="text-white" />
        </div>
      )}
    </motion.button>
  );
}

// ── Coupon input ──────────────────────────────────────────────────────────────
function CouponInput({ onApply, applied, onRemove }) {
  const [val, setVal] = useState('');
  const apply = () => {
    const c = COUPONS[val.trim().toUpperCase()];
    if (c) { onApply(val.trim().toUpperCase(), c); toast.success(`Coupon applied — ${c.label}!`); }
    else toast.error('Invalid coupon code');
  };
  return (
    <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
      <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
        <FiTag size={12} /> Coupon Code
      </p>
      {applied ? (
        <div className="flex items-center justify-between px-3 py-2.5 bg-emerald-50 rounded-lg border border-emerald-100">
          <div className="flex items-center gap-2">
            <FiCheck size={13} className="text-emerald-500" />
            <span className="text-sm font-semibold text-emerald-700">{applied}</span>
            <span className="text-xs text-emerald-500">— {COUPONS[applied].label}</span>
          </div>
          <button onClick={onRemove} className="text-slate-400 hover:text-red-500 transition p-1">
            <FiX size={13} />
          </button>
        </div>
      ) : (
        <>
          <div className="flex gap-2">
            <input value={val} onChange={e => setVal(e.target.value.toUpperCase())}
              placeholder="Enter code (e.g. BOOK20)"
              className="flex-1 px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 uppercase font-mono placeholder:normal-case placeholder:font-sans" />
            <button onClick={apply}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition">
              Apply
            </button>
          </div>
          <div className="flex gap-1.5 mt-2.5">
            {Object.keys(COUPONS).map(code => (
              <button key={code} onClick={() => setVal(code)}
                className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50 transition">
                {code}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Booking summary sidebar ──────────────────────────────────────────────────
function BookingSummary({ cat, data, finalFee, discount, coupon }) {
  const medicalSubInfo = MEDICAL_SUBS.find(s => s.key === data.category);

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
      <div className="px-4 py-3.5 border-b border-slate-100 bg-slate-50">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Booking Summary</p>
      </div>
      <div className="p-4 space-y-4">
        {/* Service */}
        {cat ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 grid place-items-center text-xl flex-shrink-0">
              {cat.icon}
            </div>
            <div>
              <p className="font-semibold text-sm text-slate-800">{cat.title}</p>
              {cat.duration && (
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <FiClock size={10} /> {cat.duration}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-10 h-10 rounded-xl bg-slate-100 grid place-items-center flex-shrink-0">
              <span className="text-slate-300 text-xl">?</span>
            </div>
            <p className="text-xs text-slate-400">No service selected</p>
          </div>
        )}

        {/* Details */}
        <div className="space-y-2.5 text-sm">
          {[
            { icon: FiVideo,    label: 'Mode',  val: data.mode === 'online' ? 'Online (Meet)' : data.mode === 'offline' ? 'In-Person' : null },
            { icon: FiCalendar, label: 'Date',  val: data.date },
            { icon: FiClock,    label: 'Time',  val: data.time },
            { icon: FiUser,     label: 'Name',  val: data.name },
            { icon: FiMail,     label: 'Email', val: data.email },
          ].filter(r => r.val).map(r => (
            <div key={r.label} className="flex items-center gap-2.5">
              <r.icon size={12} className="text-slate-400 flex-shrink-0" />
              <span className="text-slate-500 text-xs w-10">{r.label}</span>
              <span className="text-slate-700 text-xs font-medium flex-1 truncate">{r.val}</span>
            </div>
          ))}
        </div>

        {/* Pricing */}
        {cat && (
          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            {cat.orig && (
              <div className="flex justify-between text-xs text-slate-400">
                <span>Original</span>
                <span className="line-through">₹{cat.orig}</span>
              </div>
            )}
            {coupon && (
              <div className="flex justify-between text-xs text-emerald-600">
                <span>Coupon ({coupon})</span>
                <span>−₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-1.5 border-t border-slate-100">
              <span className="text-sm font-semibold text-slate-700">Total</span>
              <span className={`text-lg font-bold ${finalFee === 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                {finalFee === 0 ? 'FREE' : `₹${finalFee}`}
              </span>
            </div>
          </div>
        )}

        {/* Trust badges */}
        <div className="space-y-2 pt-1">
          {[
            { icon: FiShield, text: '256-bit SSL encryption' },
            { icon: FiLock,   text: 'Powered by Razorpay' },
            { icon: FiCheck,  text: 'Full refund if cancelled' },
          ].map(b => (
            <div key={b.text} className="flex items-center gap-2 text-xs text-slate-400">
              <b.icon size={11} className="text-emerald-500 flex-shrink-0" />
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Summary row ───────────────────────────────────────────────────────────────
const SummaryRow = ({ label, value, highlight }) => (
  <div className={`flex justify-between py-2.5 border-b border-slate-100 last:border-0 ${highlight ? 'font-bold' : ''}`}>
    <span className="text-sm text-slate-500">{label}</span>
    <span className={`text-sm font-medium ${highlight ? 'text-blue-600 text-base' : 'text-slate-800'}`}>{value}</span>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
export default function BookingWizard() {
  const { user } = useAuth();
  const razorpayReady = useRazorpay();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    category: '', mode: 'online', date: '', time: '', notes: '',
    name: user?.name || '', email: user?.email || '', phone: '',
  });
  const [busy, setBusy] = useState(false);
  const [bookedTimes, setBookedTimes] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [medicalSub, setMedicalSub] = useState(null);

  useEffect(() => {
    if (data.date) appointments.bookedSlots(data.date).then(setBookedTimes).catch(() => {});
    else setBookedTimes([]);
  }, [data.date]);

  const medicalSubInfo = MEDICAL_SUBS.find(s => s.key === data.category);
  const cat = medicalSubInfo
    ? { ...CATEGORIES.find(c => c.key === 'medical'), title: `Medical · ${medicalSubInfo.title}`, icon: medicalSubInfo.icon }
    : CATEGORIES.find(c => c.key === data.category);

  const update = patch => setData(d => ({ ...d, ...patch }));
  const baseFee   = cat?.fee ?? 0;
  const discount  = coupon ? Math.round(baseFee * COUPONS[coupon].pct / 100) : 0;
  const finalFee  = Math.max(0, baseFee - discount);
  const isMedicalParent = data.category === 'medical';

  const stepValid = [
    () => !!data.category && !isMedicalParent,
    () => !!data.mode,
    () => !!data.date && !!data.time,
    () => !!data.name && /\S+@\S+/.test(data.email),
    () => true,
  ][step]?.() ?? true;

  const submit = async () => {
    setBusy(true);
    try {
      const payload = { ...data, coupon, finalFee };
      const appt = await appointments.create(payload);

      if (finalFee === 0) {
        toast.success('Appointment confirmed — free!');
        nav('/app/appointments');
        return;
      }
      const { order, keyId } = await payments.createOrder(appt.id);
      if (!razorpayReady || !window.Razorpay) { toast.info('Loading payment…'); return; }

      new window.Razorpay({
        key: keyId, amount: order.amount, currency: order.currency,
        name: 'BookFlow', description: `${cat.title} (${data.mode})`,
        order_id: order.id,
        prefill: { name: data.name, email: data.email, contact: data.phone },
        theme: { color: '#2563eb' },
        handler: async response => {
          try {
            await payments.verify({ ...response, appointmentId: appt.id });
            toast.success("Payment successful — you're booked! 🎉");
            nav('/app/appointments');
          } catch { toast.error('Payment verification failed'); }
        },
        modal: { ondismiss: () => toast.info('Payment cancelled') },
      }).open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900">Book an Appointment</h1>
        <p className="text-slate-500 text-sm mt-0.5">Choose your service and complete booking in under 2 minutes.</p>
      </div>

      {/* Step bar */}
      <StepBar step={step} />

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-[1fr_300px] gap-5 items-start">

        {/* ── Main step panel ── */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div key={step} {...slide}
              className="bg-white rounded-xl border border-slate-200 p-6"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>

              {/* ── Step 0: Service ── */}
              {step === 0 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">Choose a service</h2>
                    <p className="text-sm text-slate-500 mt-0.5">All sessions include a satisfaction guarantee.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {CATEGORIES.map(c => (
                      <CategoryCard key={c.key} cat={c}
                        selected={data.category === c.key || (c.key === 'medical' && MEDICAL_SUBS.some(s => s.key === data.category))}
                        onClick={() => {
                          if (c.hasSubs) { update({ category: 'medical' }); setMedicalSub(null); }
                          else { update({ category: c.key }); setMedicalSub(null); }
                        }} />
                    ))}
                  </div>

                  {/* Medical sub-categories */}
                  <AnimatePresence>
                    {(data.category === 'medical' || MEDICAL_SUBS.some(s => s.key === data.category)) && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="mt-5 p-4 rounded-xl border border-emerald-200 bg-emerald-50"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xl">🏥</span>
                          <div>
                            <p className="font-semibold text-sm text-slate-800">Select a specialist</p>
                            <p className="text-xs text-emerald-600">All medical consultations are 100% free</p>
                          </div>
                          <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500 text-white">FREE</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                          {MEDICAL_SUBS.map(sub => {
                            const isSelected = data.category === sub.key;
                            return (
                              <motion.button key={sub.key}
                                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                onClick={() => { update({ category: sub.key }); setMedicalSub(sub.key); }}
                                className={`relative flex flex-col items-start gap-1 p-3 rounded-xl border-2 text-left transition-all duration-150 ${
                                  isSelected
                                    ? 'border-emerald-500 bg-white shadow-sm'
                                    : 'border-transparent bg-white/70 hover:border-emerald-200 hover:bg-white'
                                }`}>
                                <span className="text-xl">{sub.icon}</span>
                                <span className="text-xs font-semibold text-slate-800 leading-snug">{sub.title}</span>
                                <span className="text-[10px] text-slate-500 leading-snug">{sub.desc}</span>
                                {isSelected && (
                                  <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-500 grid place-items-center">
                                    <FiCheck size={9} className="text-white" />
                                  </div>
                                )}
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* ── Step 1: Mode ── */}
              {step === 1 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">How would you like to meet?</h2>
                    <p className="text-sm text-slate-500 mt-0.5">Online sessions include an auto-generated Google Meet link.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { key: 'online',  icon: FiVideo,  title: 'Online Session',  desc: 'Google Meet link generated automatically', tag: 'Recommended' },
                      { key: 'offline', icon: FiMapPin, title: 'In-Person Visit', desc: "Visit at the provider's registered address",  tag: null },
                    ].map(m => (
                      <motion.button key={m.key} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
                        onClick={() => update({ mode: m.key })}
                        className={`relative flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                          data.mode === m.key
                            ? 'border-blue-500 bg-blue-50 shadow-sm shadow-blue-100'
                            : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'
                        }`}>
                        {m.tag && (
                          <span className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                            {m.tag}
                          </span>
                        )}
                        <div className={`w-11 h-11 rounded-xl grid place-items-center flex-shrink-0 transition-colors ${
                          data.mode === m.key ? 'bg-blue-600' : 'bg-slate-100'
                        }`}>
                          <m.icon size={18} className={data.mode === m.key ? 'text-white' : 'text-slate-400'} />
                        </div>
                        <div>
                          <div className={`font-semibold text-sm ${data.mode === m.key ? 'text-blue-800' : 'text-slate-800'}`}>{m.title}</div>
                          <div className="text-xs text-slate-500 mt-1 leading-relaxed">{m.desc}</div>
                          {data.mode === m.key && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600 font-medium">
                              <FiCheck size={11} /> Selected
                            </div>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Step 2: Date & Time ── */}
              {step === 2 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">Pick a date & time</h2>
                    <p className="text-sm text-slate-500 mt-0.5">Select an available slot for your session.</p>
                  </div>
                  <div className="mb-5">
                    <label className="input-label">Date</label>
                    <input type="date" min={new Date().toISOString().slice(0,10)} value={data.date}
                      onChange={e => update({ date: e.target.value })} className="input" />
                  </div>
                  {data.date && (
                    <div>
                      <label className="input-label mb-2">Available Time Slots</label>
                      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mt-2">
                        {TIMES.map(t => {
                          const booked = bookedTimes.includes(t);
                          const sel = data.time === t;
                          return (
                            <motion.button key={t}
                              whileHover={!booked ? { scale: 1.05 } : {}}
                              onClick={() => !booked && update({ time: t })}
                              disabled={booked}
                              className={`py-2.5 rounded-lg text-xs font-semibold border transition-all ${
                                booked  ? 'border-slate-100 bg-slate-50 text-slate-300 line-through cursor-not-allowed' :
                                sel     ? 'border-blue-500 bg-blue-600 text-white shadow-sm shadow-blue-200' :
                                          'border-slate-200 bg-white hover:border-blue-300 text-slate-600 hover:text-blue-600'
                              }`}>
                              {t}
                            </motion.button>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-600 inline-block"/>Selected</span>
                        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-50 border border-slate-200 inline-block"/>Unavailable</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── Step 3: Details ── */}
              {step === 3 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">Your details</h2>
                    <p className="text-sm text-slate-500 mt-0.5">These will be shared with your provider.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {[
                      { label: 'Full Name',     key: 'name',  type: 'text',  icon: FiUser,  placeholder: 'Your full name'    },
                      { label: 'Email Address', key: 'email', type: 'email', icon: FiMail,  placeholder: 'you@email.com'     },
                      { label: 'Phone Number',  key: 'phone', type: 'tel',   icon: FiPhone, placeholder: '+91 98765 43210'   },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="input-label">{f.label}</label>
                        <div className="relative">
                          <f.icon size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type={f.type} placeholder={f.placeholder} value={data[f.key]}
                            onChange={e => update({ [f.key]: e.target.value })}
                            className="input pl-9" />
                        </div>
                      </div>
                    ))}
                    <div>
                      <label className="input-label">Consultation Fee</label>
                      <input className="input bg-slate-50 cursor-not-allowed font-semibold text-slate-700"
                        value={cat ? (cat.fee === 0 ? '✓ Free of charge' : `₹${cat.fee}`) : ''} disabled />
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Notes for provider <span className="text-slate-400 normal-case tracking-normal font-normal">(optional)</span></label>
                    <textarea rows={3} className="input resize-none" value={data.notes}
                      onChange={e => update({ notes: e.target.value })}
                      placeholder="Any specific concerns or things the provider should know…" />
                  </div>
                  {cat && cat.fee > 0 && (
                    <CouponInput applied={coupon}
                      onApply={code => setCoupon(code)}
                      onRemove={() => setCoupon(null)} />
                  )}
                </div>
              )}

              {/* ── Step 4: Review ── */}
              {step === 4 && cat && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">Review & Confirm</h2>
                    <p className="text-sm text-slate-500 mt-0.5">Check your booking details before confirming.</p>
                  </div>

                  {/* Service card */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-600 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-white/20 grid place-items-center text-3xl flex-shrink-0">{cat.icon}</div>
                    <div className="text-white">
                      <p className="font-bold text-base">{cat.title}</p>
                      <p className="text-blue-200 text-sm mt-0.5">{cat.desc}</p>
                      <p className="text-blue-100/80 text-xs mt-1 flex items-center gap-1.5">
                        <FiClock size={10} />{cat.duration}
                        <span className="mx-1">·</span>
                        {data.mode === 'online' ? <><FiVideo size={10} /> Online</> : <><FiMapPin size={10} /> In-Person</>}
                      </p>
                    </div>
                  </div>

                  {/* Details table */}
                  <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
                    <SummaryRow label="Provider"  value={cat.title} />
                    <SummaryRow label="Date"       value={data.date} />
                    <SummaryRow label="Time"       value={data.time} />
                    <SummaryRow label="Mode"       value={data.mode === 'online' ? '📹 Online (Google Meet)' : '📍 In-Person'} />
                    <SummaryRow label="Name"       value={data.name} />
                    <SummaryRow label="Email"      value={data.email} />
                    {data.phone && <SummaryRow label="Phone"  value={data.phone} />}
                    {data.notes && <SummaryRow label="Notes"  value={data.notes} />}
                    <div className="pt-3 mt-1 border-t border-slate-200">
                      {cat.orig && <SummaryRow label="Original" value={`₹${cat.orig}`} />}
                      {coupon    && <SummaryRow label={`Coupon (${coupon})`} value={`−₹${discount}`} />}
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-sm font-bold text-slate-700">Total Payable</span>
                        <span className={`text-xl font-bold ${finalFee === 0 ? 'text-emerald-600' : 'text-blue-600'}`}>
                          {finalFee === 0 ? 'FREE' : `₹${finalFee}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Security strip */}
                  <div className="flex items-center gap-3 p-3.5 bg-emerald-50 rounded-xl border border-emerald-100">
                    <FiShield className="text-emerald-500 flex-shrink-0" size={16} />
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">Secure & Protected</p>
                      <p className="text-xs text-emerald-500/80 mt-0.5">256-bit SSL · Powered by Razorpay · Full refund if cancelled before appointment</p>
                    </div>
                    <FiLock className="text-emerald-400 ml-auto flex-shrink-0" size={13} />
                  </div>
                </div>
              )}

              {/* ── Navigation ── */}
              <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
                <button
                  onClick={() => step === 0 ? nav(-1) : setStep(s => s - 1)}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all">
                  ← Back
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 hidden sm:block">Step {step + 1} of {STEPS.length}</span>
                  {step < STEPS.length - 1 ? (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(s => s + 1)} disabled={!stepValid}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-sm">
                      Continue <FiArrowRight size={14} />
                    </motion.button>
                  ) : (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={submit} disabled={busy}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition disabled:opacity-60 shadow-sm ${
                        finalFee === 0 ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'
                      }`}>
                      {busy ? (
                        <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/></svg> Processing…</>
                      ) : finalFee === 0 ? (
                        <><FiCheck size={14} /> Confirm Free Booking</>
                      ) : (
                        <><FiLock size={13} /> Pay ₹{finalFee} Securely</>
                      )}
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Booking summary ── */}
        <div className="lg:sticky lg:top-6">
          <BookingSummary cat={cat} data={data} finalFee={finalFee} discount={discount} coupon={coupon} />
        </div>

      </div>
    </div>
  );
}
