'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export function FloatingParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !isMounted) return;

    const container = containerRef.current;
    const particleCount = 15; // Reduced from 50 to 15
    
    // Create optimized floating particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute pointer-events-none will-change-transform';
      
      // Predefined sizes and colors for better performance
      const sizes = [3, 4, 5, 6];
      const size = sizes[i % sizes.length];
      const colors = ['#3b82f6', '#8b5cf6', '#22c55e'];
      const color = colors[i % colors.length];
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = color;
      particle.style.borderRadius = '50%';
      particle.style.boxShadow = `0 0 ${size}px ${color}40`;
      particle.style.opacity = '0.4'; // Reduced opacity
      
      // Predefined positions
      particle.style.left = `${(i * 7) % 100}%`;
      particle.style.top = `${(i * 13) % 100}%`;
      
      container.appendChild(particle);
      
      // Simplified floating animation with less frequency
      anime({
        targets: particle,
        translateY: [
          { value: -15, duration: 3000 + (i * 200) },
          { value: 15, duration: 3000 + (i * 200) },
          { value: -15, duration: 3000 + (i * 200) }
        ],
        translateX: [
          { value: -10, duration: 4000 + (i * 300) },
          { value: 10, duration: 4000 + (i * 300) },
          { value: -10, duration: 4000 + (i * 300) }
        ],
        rotate: [0, 360],
        scale: [
          { value: 0.9, duration: 2500 },
          { value: 1.1, duration: 2500 },
          { value: 0.9, duration: 2500 }
        ],
        duration: 8000, // Slower animations
        loop: true,
        delay: i * 400, // Staggered start
        easing: 'easeInOutSine',
      });
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
