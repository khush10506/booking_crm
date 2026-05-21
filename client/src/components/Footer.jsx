import { Link } from 'react-router-dom';
import { FiGrid } from 'react-icons/fi';

const COLS = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing',  to: '/pricing'  },
      { label: 'Sign up',  to: '/signup'   },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About',   to: '/about' },
      { label: 'Contact', to: '/about' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy',  to: '/' },
      { label: 'Terms of Service', to: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Brand col */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg grid place-items-center"
                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                <FiGrid size={13} className="text-white" />
              </div>
              <span className="font-extrabold text-slate-900 dark:text-white">
                Book<span className="text-brand-600">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Smart appointment booking &amp; CRM for modern service providers.
            </p>
          </div>
          {/* Link cols */}
          {COLS.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                {col.heading}
              </p>
              <ul className="space-y-2">
                {col.links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 dark:text-slate-500">
          <span>© {new Date().getFullYear()} BookFlow · Smart Appointment &amp; CRM</span>
          <span>Built with the MERN stack · Final Year Project</span>
        </div>
      </div>
    </footer>
  );
}
