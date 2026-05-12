export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/60 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} BookFlow — Smart Appointment Booking & CRM</span>
        <span>Built with the MERN stack</span>
      </div>
    </footer>
  );
}
