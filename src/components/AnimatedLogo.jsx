import React from 'react';

export default function AnimatedLogo() {
  return (
    <div className="logo-network-wrap" aria-label="Landmine Soft animated logo">
      <svg className="logo-network-svg" viewBox="0 0 320 320" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="logoAccent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B88A2A" />
            <stop offset="100%" stopColor="#F5D77A" />
          </linearGradient>
          <filter id="logoGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="160" cy="160" r="118" className="logo-ring" />

        <line x1="160" y1="42" x2="236" y2="70" className="logo-line line-1" />
        <line x1="236" y1="70" x2="278" y2="138" className="logo-line line-2" />
        <line x1="278" y1="138" x2="262" y2="214" className="logo-line line-3" />
        <line x1="262" y1="214" x2="200" y2="270" className="logo-line line-4" />
        <line x1="200" y1="270" x2="120" y2="270" className="logo-line line-5" />
        <line x1="120" y1="270" x2="58" y2="214" className="logo-line line-6" />
        <line x1="58" y1="214" x2="42" y2="138" className="logo-line line-7" />
        <line x1="42" y1="138" x2="84" y2="70" className="logo-line line-8" />
        <line x1="84" y1="70" x2="160" y2="42" className="logo-line line-9" />

        <line x1="160" y1="42" x2="160" y2="160" className="logo-line line-10" />
        <line x1="278" y1="138" x2="160" y2="160" className="logo-line line-11" />
        <line x1="200" y1="270" x2="160" y2="160" className="logo-line line-12" />
        <line x1="58" y1="214" x2="160" y2="160" className="logo-line line-13" />
        <line x1="84" y1="70" x2="160" y2="160" className="logo-line line-14" />

        <circle cx="160" cy="42" r="6" className="logo-node node-1" />
        <circle cx="236" cy="70" r="5" className="logo-node node-2" />
        <circle cx="278" cy="138" r="5" className="logo-node node-3" />
        <circle cx="262" cy="214" r="5" className="logo-node node-4" />
        <circle cx="200" cy="270" r="5" className="logo-node node-5" />
        <circle cx="120" cy="270" r="5" className="logo-node node-6" />
        <circle cx="58" cy="214" r="5" className="logo-node node-7" />
        <circle cx="42" cy="138" r="5" className="logo-node node-8" />
        <circle cx="84" cy="70" r="5" className="logo-node node-9" />
        <circle cx="160" cy="160" r="7" className="logo-node node-10" filter="url(#logoGlow)" />

        <circle r="3" fill="url(#logoAccent)" filter="url(#logoGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" path="M160 42 L236 70 L278 138 L262 214 L200 270 L120 270 L58 214 L42 138 L84 70 Z" />
        </circle>
        <circle r="2.5" fill="url(#logoAccent)" opacity="0.9" filter="url(#logoGlow)">
          <animateMotion begin="1s" dur="3.2s" repeatCount="indefinite" path="M84 70 L160 160 L278 138" />
        </circle>
      </svg>
      <p className="logo-network-name">Landmine Soft</p>
    </div>
  );
}
