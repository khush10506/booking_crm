// Lightweight placeholder static pages; richer versions can replace these later.
export const About = () => (
  <div className="max-w-4xl mx-auto px-6 py-16">
    <h1 className="text-4xl font-bold mb-4">About BookFlow</h1>
    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
      BookFlow is a final-year MERN project demonstrating an end-to-end appointment booking & CRM platform
      with Google Meet, Calendar, and Razorpay integrations.
    </p>
  </div>
);

export const Contact = () => (
  <div className="max-w-4xl mx-auto px-6 py-16">
    <h1 className="text-4xl font-bold mb-4">Contact</h1>
    <p className="text-slate-600 dark:text-slate-300">Email: support@bookflow.local</p>
  </div>
);

export const Services = () => {
  const items = [
    { key: 'medical', title: 'Medical Consultation', fee: 1 },
    { key: 'career', title: 'Career Counseling', fee: 600 },
    { key: 'technical', title: 'Technical Support', fee: 500 },
    { key: 'fitness', title: 'Fitness Consultation', fee: 700 },
    { key: 'tutoring', title: 'Tutoring Session', fee: 400 },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-2">Our Services</h1>
      <p className="text-slate-500 mb-10">Choose a category to book an appointment.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((s) => (
          <div key={s.key} className="card hover:-translate-y-1 transition">
            <div className="text-xs font-semibold text-brand-600 uppercase">{s.key}</div>
            <h3 className="text-xl font-semibold mt-1">{s.title}</h3>
            <p className="text-slate-500 text-sm mt-1">Online or offline · 30 min session</p>
            <div className="flex justify-between items-center mt-5">
              <span className="text-2xl font-bold">₹{s.fee}</span>
              <a href="/register" className="btn-primary">Book</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
