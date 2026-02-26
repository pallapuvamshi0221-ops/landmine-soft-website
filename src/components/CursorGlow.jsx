import React, { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      const { clientX, clientY } = e;
      if (glowRef.current) {
        glowRef.current.style.left = `${clientX - 15}px`;
        glowRef.current.style.top = `${clientY - 15}px`;
      }
    };

    const handleMouseDown = () => {
      if (glowRef.current) {
        glowRef.current.classList.add('active');
      }
    };

    const handleMouseUp = () => {
      if (glowRef.current) {
        glowRef.current.classList.remove('active');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow-wrapper" />;
}
