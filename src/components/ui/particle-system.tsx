'use client';

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

interface ParticleSystemProps {
  particleCount?: number;
  particleColor?: string;
  particleSize?: number;
  animationType?: 'float' | 'orbit' | 'explosion' | 'wave';
  className?: string;
}

export function ParticleSystem({
  particleCount = 50,
  particleColor = '#9333ea',
  particleSize = 4,
  animationType = 'float',
  className = '',
}: ParticleSystemProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = ''; // Clear previous particles

    // Create particles
    const particles: HTMLDivElement[] = [];
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full pointer-events-none';
      particle.style.width = `${particleSize}px`;
      particle.style.height = `${particleSize}px`;
      particle.style.backgroundColor = particleColor;
      particle.style.opacity = '0.7';
      
      // Random initial position
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      container.appendChild(particle);
      particles.push(particle);
    }

    // Animate based on type
    switch (animationType) {
      case 'float':
        animateFloat(particles);
        break;
      case 'orbit':
        animateOrbit(particles, container);
        break;
      case 'explosion':
        animateExplosion(particles);
        break;
      case 'wave':
        animateWave(particles);
        break;
    }

    return () => {
      container.innerHTML = '';
    };
  }, [particleCount, particleColor, particleSize, animationType]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    />
  );
}

function animateFloat(particles: HTMLDivElement[]) {
  particles.forEach((particle, index) => {
    // Enhanced floating with 3D effects
    anime({
      targets: particle,
      translateY: [0, -30, 10, 0],
      translateX: [0, Math.random() * 20 - 10, Math.random() * 15 - 7.5, 0],
      scale: [0.8, 1.3, 0.9, 1.1],
      rotateZ: [0, 360],
      opacity: [0.5, 1, 0.3, 0.8],
      filter: ['blur(0px) brightness(1)', 'blur(1px) brightness(1.5)', 'blur(0px) brightness(1)'],
      boxShadow: [
        '0 0 0 rgba(59, 130, 246, 0)',
        '0 0 20px rgba(59, 130, 246, 0.8)',
        '0 0 10px rgba(168, 85, 247, 0.6)',
        '0 0 0 rgba(59, 130, 246, 0)'
      ],
      duration: 4000 + Math.random() * 3000,
      delay: index * 150,
      easing: 'easeInOutQuart',
      loop: true,
      direction: index % 2 === 0 ? 'normal' : 'reverse',
    });
  });
}

function animateOrbit(particles: HTMLDivElement[], container: HTMLDivElement) {
  const centerX = container.offsetWidth / 2;
  const centerY = container.offsetHeight / 2;
  
  particles.forEach((particle, index) => {
    const radius = 80 + Math.random() * 120;
    const angle = (index / particles.length) * 2 * Math.PI;
    const speed = 8000 + Math.random() * 4000;
    
    particle.style.left = `${centerX + Math.cos(angle) * radius}px`;
    particle.style.top = `${centerY + Math.sin(angle) * radius}px`;
    
    // Enhanced orbital motion with pulsing and trail effects
    anime({
      targets: particle,
      rotate: 360,
      scale: [0.8, 1.4, 0.8],
      opacity: [0.6, 1, 0.3, 1],
      filter: ['blur(0px) hue-rotate(0deg)', 'blur(2px) hue-rotate(180deg)', 'blur(0px) hue-rotate(360deg)'],
      boxShadow: [
        '0 0 5px rgba(59, 130, 246, 0.5)',
        '0 0 25px rgba(168, 85, 247, 0.8)',
        '0 0 15px rgba(34, 197, 94, 0.6)',
        '0 0 5px rgba(59, 130, 246, 0.5)'
      ],
      duration: speed,
      easing: 'linear',
      loop: true,
      transformOrigin: `${-Math.cos(angle) * radius}px ${-Math.sin(angle) * radius}px`,
    });
  });
}

function animateExplosion(particles: HTMLDivElement[]) {
  particles.forEach((particle, index) => {
    const angle = Math.random() * 2 * Math.PI;
    const distance = 200 + Math.random() * 200;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance;
    
    anime({
      targets: particle,
      translateX: [0, endX],
      translateY: [0, endY],
      scale: [1, 0],
      opacity: [1, 0],
      duration: 2000 + Math.random() * 1000,
      delay: index * 50,
      easing: 'easeOutQuad',
      complete: function() {
        // Reset for next explosion
        anime.set(particle, {
          translateX: 0,
          translateY: 0,
          scale: 1,
          opacity: 0.7,
        });
        
        // Restart animation
        setTimeout(() => {
          animateExplosion([particle]);
        }, Math.random() * 3000);
      }
    });
  });
}

function animateWave(particles: HTMLDivElement[]) {
  particles.forEach((particle, index) => {
    anime({
      targets: particle,
      translateY: [0, -30 * Math.sin((index / particles.length) * Math.PI), 0],
      duration: 2000,
      delay: index * 100,
      easing: 'easeInOutSine',
      loop: true,
    });
  });
}
