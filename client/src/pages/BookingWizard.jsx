import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight, FiVideo, FiMapPin } from 'react-icons/fi';
import { appointments, payments } from '../services/endpoints';
import { useRazorpay } from '../hooks/useRazorpay';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
  { key: 'medical', title: 'Medical Consultation', fee: 1, desc: 'Licensed doctors, 30-min session' },
  { key: 'career', title: 'Career Counseling', fee: 600, desc: 'Resume, interview, planning' },
  { key: 'technical', title: 'Technical Support', fee: 500, desc: 'Code, infra, debugging' },
  { key: 'fitness', title: 'Fitness Consultation', fee: 700, desc: 'Trainers & nutritionists' },
  { key: 'tutoring', title: 'Tutoring Session', fee: 400, desc: '1-on-1 academic help' },
];

const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

export default function BookingWizard() {
  const { user } = useAuth();
  const razorpayReady = useRazorpay();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    category: '',
    mode: 'online',
    date: '',
    time: '',
    notes: '',
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
  });
  const [busy, setBusy] = useState(false);

  const cat = CATEGORIES.find((c) => c.key === data.category);
  const update = (patch) => setData((d) => ({ ...d, ...patch }));

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  const submit = async () => {
    setBusy(true);
    try {
      const appt = await appointments.create(data);
      const { order, keyId } = await payments.createOrder(appt.id);
      if (!razorpayReady || !window.Razorpay) {
        toast.info('Loading payment gateway…');
        return;
      }
      const rzp = new window.Razorpay({
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'BookFlow',
        description: `${cat.title} (${data.mode})`,
        order_id: order.id,
        prefill: { name: data.name, email: data.email, contact: data.phone },
        theme: { color: '#4f6bff' },
        handler: async (response) => {
          try {
            await payments.verify({ ...response, appointmentId: appt.id });
            toast.success('Payment successful — appointment confirmed!');
            nav('/dashboard/appointments');
          } catch (e) {
            toast.error(e.response?.data?.message || 'Verification failed');
          }
        },
        modal: { ondismiss: () => toast.info('Payment cancelled') },
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBusy(false);
    }
  };

  const stepValid = [
    () => !!data.category,
    () => !!data.mode,
    () => !!data.date && !!data.time,
    () => data.name && /\S+@\S+/.test(data.email),
  ][step]?.() ?? true;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        {['Category', 'Mode', 'Date & time', 'Details'].map((label, i) => (
          <div key={label} className="flex-1 flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full grid place-items-center text-sm font-semibold ${
                i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-brand-500 text-white' : 'bg-slate-200 dark:bg-white/10'
              }`}
            >
              {i < step ? <FiCheck /> : i + 1}
            </div>
            <div className="text-xs font-medium hidden sm:block">{label}</div>
            {i < 3 && <div className="flex-1 h-0.5 bg-slate-200 dark:bg-white/10" />}
          </div>
        ))}
      </div>

      <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="card">
        {step === 0 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Choose a service</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => update({ category: c.key })}
                  className={`text-left p-4 rounded-2xl border transition ${
                    data.category === c.key ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-slate-200 dark:border-white/10 hover:border-brand-400'
                  }`}
                >
                  <div className="text-xs uppercase text-brand-600 font-semibold">{c.key}</div>
                  <div className="font-semibold mt-1">{c.title}</div>
                  <div className="text-sm text-slate-500">{c.desc}</div>
                  <div className="mt-3 text-xl font-bold">₹{c.fee}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold mb-4">How would you like to meet?</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { key: 'online', icon: FiVideo, title: 'Online', desc: 'Auto-generated Google Meet link' },
                { key: 'offline', icon: FiMapPin, title: 'Offline', desc: 'In-person, calendar event only' },
              ].map((m) => (
                <button
                  key={m.key}
                  onClick={() => update({ mode: m.key })}
                  className={`flex items-start gap-4 p-5 rounded-2xl border text-left transition ${
                    data.mode === m.key ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-slate-200 dark:border-white/10 hover:border-brand-400'
                  }`}
                >
                  <m.icon className="text-2xl text-brand-500" />
                  <div>
                    <div className="font-semibold">{m.title}</div>
                    <div className="text-sm text-slate-500">{m.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Pick a date & time</h2>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={data.date}
              onChange={(e) => update({ date: e.target.value })}
              className="input mb-5"
            />
            <label className="block text-sm font-medium mb-2">Time slot</label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {TIMES.map((t) => (
                <button
                  key={t}
                  onClick={() => update({ time: t })}
                  className={`py-2 rounded-lg text-sm font-medium border ${
                    data.time === t ? 'bg-brand-500 text-white border-brand-500' : 'border-slate-200 dark:border-white/10 hover:border-brand-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Your details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input className="input" value={data.name} onChange={(e) => update({ name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input className="input" type="email" value={data.email} onChange={(e) => update({ email: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input className="input" value={data.phone} onChange={(e) => update({ phone: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Fee</label>
                <input className="input" value={cat ? `₹${cat.fee}` : ''} disabled />
              </div>
            </div>
            <label className="block text-sm font-medium mt-4 mb-1">Notes (optional)</label>
            <textarea
              rows={3}
              className="input"
              value={data.notes}
              onChange={(e) => update({ notes: e.target.value })}
              placeholder="Anything the consultant should know in advance?"
            />
          </>
        )}

        <div className="mt-8 flex justify-between">
          <button onClick={back} disabled={step === 0} className="btn-ghost disabled:opacity-30">Back</button>
          {step < 3 ? (
            <button onClick={next} disabled={!stepValid} className="btn-primary disabled:opacity-50">
              Continue <FiArrowRight />
            </button>
          ) : (
            <button onClick={submit} disabled={!stepValid || busy} className="btn-primary disabled:opacity-50">
              {busy ? 'Processing…' : `Pay ₹${cat?.fee || 0} & confirm`}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
