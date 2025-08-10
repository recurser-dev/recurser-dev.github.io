'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

export function useMouseEffects() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only enable mouse effects on larger screens for performance
    if (window.innerWidth < 768) return;
    
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Create custom cursor and follower
    const cursor = document.createElement('div');
    cursor.className = 'fixed w-4 h-4 bg-primary rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100';
    cursor.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const follower = document.createElement('div');
    follower.className = 'fixed w-8 h-8 border-2 border-primary/50 rounded-full pointer-events-none z-[9998] transition-all duration-300';
    follower.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(follower);
    followerRef.current = follower;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const updateFollower = () => {
      const dx = mouseX - followerX;
      const dy = mouseY - followerY;
      
      followerX += dx * 0.08; // Reduced from 0.1 for smoother motion
      followerY += dy * 0.08;
      
      follower.style.left = `${followerX}px`;
      follower.style.top = `${followerY}px`;
      
      // Throttle the animation frame requests
      setTimeout(() => requestAnimationFrame(updateFollower), 16); // ~60fps instead of unlimited
    };

    // Hover effects for interactive elements
    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target && typeof target.matches === 'function' && target.matches('button, a, [role="button"]')) {
        anime({
          targets: cursor,
          scale: 2,
          duration: 200,
          easing: 'easeOutQuart',
        });
        
        anime({
          targets: follower,
          scale: 1.5,
          duration: 200,
          easing: 'easeOutQuart',
        });
        
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'absolute w-1 h-1 bg-primary/20 rounded-full pointer-events-none animate-ping';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        target.style.position = 'relative';
        target.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      }
    };

    const handleMouseLeave = () => {
      anime({
        targets: cursor,
        scale: 1,
        duration: 200,
        easing: 'easeOutQuart',
      });
      
      anime({
        targets: follower,
        scale: 1,
        duration: 200,
        easing: 'easeOutQuart',
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);
    updateFollower();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      cursor.remove();
      follower.remove();
    };
  }, []);

  return null;
}
