import React from 'react';

export default function TestimonialCard({ quote, author, role }) {
  return (
    <div className="group scroll-reveal">
      <div className="card-glass-premium rounded-2xl p-8 h-full border-l-4 border-cyan-300/60 transition">
        <svg className="w-8 h-8 text-cyan-300/70 mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2.5 4a.5.5 0 01.5-.5h6a.5.5 0 010 1H3.5a.5.5 0 01-.5-.5zm0 3a.5.5 0 01.5-.5h6a.5.5 0 010 1H3.5a.5.5 0 01-.5-.5zm0 3a.5.5 0 01.5-.5h9a.5.5 0 010 1H3.5a.5.5 0 01-.5-.5zm0 3a.5.5 0 01.5-.5h9a.5.5 0 010 1H3.5a.5.5 0 01-.5-.5z" /></svg>
        <p className="text-lg text-slate-300 italic mb-6 leading-relaxed">"{quote}"</p>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-cyan-300 rounded-full" />
          <p className="font-heading font-bold text-white">{author}</p>
        </div>
        <p className="text-sm text-slate-400 mt-1">{role}</p>
      </div>
    </div>
  );
} 
