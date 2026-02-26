import React from 'react';

export default function ServiceCard({ icon, title, description }) {
  return (
    <div className="group relative scroll-reveal">
      <div className="card-glass-premium rounded-2xl p-8 h-full">
        <div className="text-6xl mb-4 group-hover:scale-110 transition duration-300">{icon}</div>
        <h3 className="text-2xl font-heading font-bold mb-3 text-white group-hover:text-cyan-300 transition">{title}</h3>
        <p className="text-slate-400 leading-relaxed mb-4">{description}</p>
        <button className="text-cyan-300 hover:text-cyan-200 transition font-semibold flex items-center gap-2">
          Learn More
          <svg className="w-4 h-4 group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
} 
