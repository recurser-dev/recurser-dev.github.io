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
    const particleCount = 50;
    
    // Create spectacular floating particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute pointer-events-none';
      
      // Random sizes and colors
      const size = Math.random() * 8 + 2;
      const colors = ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = color;
      particle.style.borderRadius = '50%';
      particle.style.boxShadow = `0 0 ${size * 2}px ${color}40`;
      particle.style.opacity = '0.6';
      
      // Random position
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      container.appendChild(particle);
      
      // Spectacular floating animation
      anime({
        targets: particle,
        translateY: [
          { value: -20, duration: 2000 },
          { value: 20, duration: 2000 },
          { value: -20, duration: 2000 }
        ],
        translateX: [
          { value: -15, duration: 3000 },
          { value: 15, duration: 3000 },
          { value: -15, duration: 3000 }
        ],
        rotate: [0, 360],
        scale: [
          { value: 0.8, duration: 1500 },
          { value: 1.2, duration: 1500 },
          { value: 0.8, duration: 1500 }
        ],
        opacity: [
          { value: 0.3, duration: 2000 },
          { value: 0.8, duration: 2000 },
          { value: 0.3, duration: 2000 }
        ],
        boxShadow: [
          `0 0 ${size * 2}px ${color}40`,
          `0 0 ${size * 6}px ${color}80`,
          `0 0 ${size * 2}px ${color}40`
        ],
        duration: 6000,
        loop: true,
        delay: Math.random() * 3000,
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
