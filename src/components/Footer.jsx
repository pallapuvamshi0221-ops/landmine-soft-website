import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-slate-300 mt-24 border-t border-slate-700/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 py-16">
          <div>
            <Link to="/" className="text-2xl font-bold text-white hover:text-amber-300 transition inline-block">
              Landmine <span className="text-gradient">Soft</span>
            </Link>
            <p className="text-slate-400 mt-4 text-sm">Enterprise software solutions for companies that scale.</p>
            <div className="mt-4 space-y-1 text-sm text-slate-400">
              <p>Hyderabad, Telangana 500081, India</p>
              <p>
                <a href="mailto:contact@landminesoft.com" className="hover:text-amber-300 transition">
                  contact@landminesoft.com
                </a>
              </p>
              <p>
                <a href="tel:+919059024653" className="hover:text-amber-300 transition">
                  +91-90590-24-653
                </a>
              </p>
            </div>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-slate-500 hover:text-amber-300 transition"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-amber-300 transition" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.5 8.5V6.9c0-.8.5-1.4 1.5-1.4h1.4V3h-2.1C11.7 3 10.5 4.5 10.5 6.7v1.8H8.6V11h1.9v10h3V11h2.4l.4-2.5h-2.8z" />
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-amber-300 transition" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M16.601 2H3.399C2.626 2 2 2.613 2 3.413v13.174C2 17.387 2.626 18 3.399 18h13.202C17.374 18 18 17.387 18 16.587V3.413C18 2.613 17.374 2 16.601 2zM6.734 15.05H4.896V8.471h1.838v6.579zM5.815 7.668a1.067 1.067 0 110-2.134 1.067 1.067 0 010 2.134zm9.235 7.382h-1.838v-3.199c0-.762-.027-1.743-1.063-1.743-1.064 0-1.227.83-1.227 1.686v3.256h-1.838V8.471h1.766v.901h.025c.246-.466.85-1.063 1.749-1.063 1.87 0 2.214 1.23 2.214 2.83v3.911z" />
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-amber-300 transition" aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.545 2.914 1.209.092-.937.35-1.546.636-1.903-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.817c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.481C17.138 18.195 20 14.44 20 10.017 20 4.484 15.522 0 10 0z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-slate-500 hover:text-amber-300 transition">Web Development</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-amber-300 transition">Mobile Apps</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-amber-300 transition">UI/UX Design</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-amber-300 transition">Backend Systems</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-amber-300 transition">Cloud Infrastructure</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-slate-500 hover:text-amber-300 transition">About Us</Link></li>
              <li><Link to="/careers" className="text-slate-500 hover:text-amber-300 transition">Careers</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-amber-300 transition">Contact</Link></li>
              <li><Link to="/faq" className="text-slate-500 hover:text-amber-300 transition">FAQ</Link></li>
              <li><Link to="/blog" className="text-slate-500 hover:text-amber-300 transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Legal</h4>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-slate-500 hover:text-amber-300 transition">Privacy Policy</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-amber-300 transition">Terms of Service</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-amber-300 transition">Cookie Policy</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-amber-300 transition">Code of Conduct</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for the latest updates and insights.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition outline-none"
                required
              />
              <button
                type="submit"
                className="w-full btn-primary-premium font-semibold py-2 rounded-lg transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-700 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">&copy; 2026 Landmine Soft. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}


