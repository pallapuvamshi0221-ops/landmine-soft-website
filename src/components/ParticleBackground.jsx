import React, { useMemo } from 'react';

export default function ParticleBackground() {
  const particles = useMemo(
    () => Array.from({ length: 48 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 1 + Math.random() * 2.6,
      duration: 14 + Math.random() * 18,
      delay: Math.random() * 8,
      drift: (Math.random() * 80 - 40).toFixed(1),
    })),
    []
  );

  return (
    <div className="particle-bg" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ['--particle-drift']: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
