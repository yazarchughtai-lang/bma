import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Subjects', path: '/subjects' },
  { name: 'About', path: '/about' },
  { name: 'Results', path: '/results' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-[#F4F6FA] py-4"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm">
              <span className="text-secondary text-2xl font-bold leading-none">B</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-primary">BrightMind <span className="text-secondary">Academy</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
            {NAV_LINKS.map((link) => (
              <div key={link.path} className="relative">
                <Link
                  to={link.path}
                  className={`transition-colors hover:text-secondary ${
                    location.pathname === link.path 
                      ? 'text-secondary' 
                      : 'text-primary'
                  }`}
                >
                  {link.name}
                </Link>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-secondary"
                  />
                )}
              </div>
            ))}
            <Link
              to="/contact"
              className="bg-secondary text-primary px-6 py-2.5 font-bold uppercase text-xs tracking-widest hover:bg-opacity-90 transition-all rounded-sm"
            >
              Book a Free Trial
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute left-0 right-0 top-full bg-white shadow-xl md:hidden border-b border-accent"
        >
          <div className="flex flex-col px-4 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium py-2 uppercase tracking-wider ${
                  location.pathname === link.path ? 'text-secondary' : 'text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-block bg-secondary text-primary px-6 py-3 font-bold uppercase text-xs tracking-widest text-center hover:bg-opacity-90 rounded-sm"
            >
              Book Free Trial Class
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
