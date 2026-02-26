import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/careers', label: 'Careers' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const SunIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 5a1 1 0 011-1V2a1 1 0 10-2 0v2a1 1 0 011 1zm4.22 1.78a1 1 0 011.415 0l1.414-1.414a1 1 0 10-1.414-1.414L14.22 5.364a1 1 0 010 1.414zM10 15a1 1 0 011 1v2a1 1 0 10-2 0v-2a1 1 0 011-1zm-4.22-1.78a1 1 0 010-1.414L4.366 10.22a1 1 0 00-1.414 1.414l1.414 1.414a1 1 0 001.415 0z" />
      <path fillRule="evenodd" d="M10 6a4 4 0 100 8 4 4 0 000-8z" clipRule="evenodd" />
    </svg>
  );

  const MoonIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M17.293 13.293a8 8 0 01-11.414-11.414 8.002 8.002 0 1011.414 11.414z" />
    </svg>
  );

  const navClass = scrolled
    ? 'fixed top-3 left-1/2 -translate-x-1/2 w-[96%] max-w-7xl z-50 rounded-2xl nav-shell nav-shell-scrolled'
    : 'fixed top-4 left-1/2 -translate-x-1/2 w-[96%] max-w-7xl z-50 rounded-2xl nav-shell';

  return (
    <nav className={navClass}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-white hover:text-amber-300 transition">
              Landmine <span className="text-gradient">Soft</span>
            </Link>
          </div>

          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link px-3 py-2 text-sm font-medium text-slate-200"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-slate-700/60">
              <Link to="/login" className="nav-link px-3 py-2 text-sm font-medium text-slate-200">
                Login
              </Link>
              <Link to="/register" className="btn-illusion px-4 py-2 rounded-full text-sm font-semibold transition">
                Sign Up
              </Link>
              <button
                onClick={toggleTheme}
                className="p-2 text-slate-200 hover:text-amber-300 transition"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? SunIcon : MoonIcon}
              </button>
            </div>
          </div>

          <div className="flex items-center sm:hidden gap-2">
            <button onClick={toggleTheme} className="p-2 text-slate-200 hover:text-amber-300" aria-label="Toggle theme">
              {theme === 'dark' ? SunIcon : MoonIcon}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-slate-200"
              type="button"
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="sm:hidden rounded-b-2xl border-t border-slate-700/70 bg-slate-900/95 backdrop-blur-xl">
          <div className="pt-2 pb-3 space-y-1 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-3 py-2 text-slate-200 hover:bg-slate-800 rounded-lg transition"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 space-y-2 border-t border-slate-700">
              <Link
                to="/login"
                className="block px-3 py-2 text-slate-200 hover:bg-slate-800 rounded-lg transition"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block px-3 py-2 btn-illusion rounded-full font-semibold text-center transition"
                onClick={() => setOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}


