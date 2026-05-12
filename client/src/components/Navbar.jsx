import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 glass rounded-none border-b"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold bg-hero-gradient bg-clip-text text-transparent">
          BookFlow
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" className="hover:text-brand-500">Home</NavLink>
          <NavLink to="/services" className="hover:text-brand-500">Services</NavLink>
          <NavLink to="/about" className="hover:text-brand-500">About</NavLink>
          <NavLink to="/contact" className="hover:text-brand-500">Contact</NavLink>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard" className="btn-ghost">Dashboard</Link>
              <button onClick={logout} className="btn-primary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/register" className="btn-primary">Get started</Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
