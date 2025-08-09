'use client';

import { useEffect, useState } from 'react';
import anime from 'animejs';

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Predefined positions to avoid hydration mismatch
  const particlePositions = [
    { left: 10, top: 20, delay: 0.5 },
    { left: 85, top: 15, delay: 1.2 },
    { left: 25, top: 80, delay: 0.8 },
    { left: 70, top: 65, delay: 1.5 },
    { left: 45, top: 30, delay: 0.3 },
    { left: 15, top: 55, delay: 1.8 },
    { left: 90, top: 45, delay: 0.7 },
    { left: 35, top: 90, delay: 1.1 },
    { left: 65, top: 25, delay: 0.9 },
    { left: 50, top: 70, delay: 1.6 },
    { left: 20, top: 40, delay: 0.4 },
    { left: 80, top: 85, delay: 1.3 },
    { left: 55, top: 10, delay: 0.6 },
    { left: 30, top: 60, delay: 1.7 },
    { left: 75, top: 35, delay: 1.0 },
    { left: 40, top: 75, delay: 0.2 },
    { left: 60, top: 50, delay: 1.4 },
    { left: 25, top: 25, delay: 0.8 },
    { left: 85, top: 70, delay: 1.9 },
    { left: 45, top: 85, delay: 0.5 }
  ];

  useEffect(() => {
    // Create enhanced loading animation sequence with spectacular effects
    const timeline = anime.timeline({
      easing: 'easeOutExpo',
      complete: () => {
        setTimeout(() => {
          setIsLoading(false);
        }, 800);
      }
    });

    // Enhanced logo/text animation with 3D effects
    timeline
      .add({
        targets: '.loader-text',
        scale: [0, 1.2, 1],
        opacity: [0, 1],
        rotateY: [90, 0],
        filter: ['blur(10px) brightness(0.5)', 'blur(0px) brightness(1.5)', 'blur(0px) brightness(1)'],
        textShadow: [
          '0 0 0 transparent',
          '0 0 30px rgba(59, 130, 246, 0.8)',
          '0 0 15px rgba(59, 130, 246, 0.4)'
        ],
        duration: 1200,
      })
      .add({
        targets: '.loader-dot',
        scale: [0, 1.5, 1],
        opacity: [0, 1],
        rotateZ: [0, 360],
        backgroundColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)'
        ],
        boxShadow: [
          '0 0 0 rgba(59, 130, 246, 0)',
          '0 0 20px rgba(59, 130, 246, 0.8)',
          '0 0 10px rgba(59, 130, 246, 0.4)'
        ],
        duration: 600,
        delay: anime.stagger(150),
      }, '-=600')
      .add({
        targets: '.loader-text',
        scale: [1, 1.1, 0],
        opacity: [1, 0],
        rotateX: [0, 180],
        filter: ['blur(0px)', 'blur(5px)'],
        duration: 800,
        delay: 1500,
      })
      .add({
        targets: '.loader-bg',
        translateY: '-100%',
        opacity: [1, 0],
        filter: ['blur(0px)', 'blur(20px)'],
        duration: 1000,
      }, '-=400');

  }, []);

  if (!isLoading) return null;

  return (
    <div className="loader-bg fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="loader-text text-4xl md:text-6xl font-bold text-foreground mb-8">
          Caleb
        </div>
        <div className="flex justify-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="loader-dot w-3 h-3 bg-primary rounded-full"
            />
          ))}
        </div>
      </div>
      
      {/* Animated particles during loading */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particlePositions.map((particle, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-accent/50 rounded-full animate-pulse"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
