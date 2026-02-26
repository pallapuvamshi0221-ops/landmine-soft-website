import React from 'react';
import { Link } from 'react-router-dom';

export default function CTA({ title, subtitle, buttonText, buttonLink }) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-mesh-morph" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-mesh-morph" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-5xl sm:text-6xl font-heading font-bold mb-6 text-gradient animate-scale-pop">{title}</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed" style={{ animation: 'slideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both' }}>{subtitle}</p>
        <Link
          to={buttonLink}
          className="group relative inline-block px-10 py-4 rounded-lg font-heading font-bold text-lg overflow-hidden magnetic-hover btn-illusion"
          style={{ animation: 'slideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both' }}>
          <div className="absolute inset-0 glass group-hover:glass-lg transition opacity-80" />
          <span className="relative z-10 transition">{buttonText}</span>
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 border border-accent/50 rounded-lg animate-glow-pulse" />
        </Link>
      </div>
    </section>
  );
}
