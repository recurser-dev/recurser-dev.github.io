'use client';

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  animationType?: 'typewriter' | 'fade-in-up' | 'slide-in' | 'bounce-in' | 'wave' | 'glow';
  delay?: number;
  duration?: number;
  triggerOnScroll?: boolean;
  children?: React.ReactNode;
}

export function AnimatedText({
  text,
  className,
  animationType = 'fade-in-up',
  delay = 0,
  duration = 1000,
  triggerOnScroll = true,
  children,
}: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const element = textRef.current;
    
    const runAnimation = () => {
      switch (animationType) {
        case 'typewriter':
          typewriterAnimation(element, text, duration);
          break;
        case 'fade-in-up':
          fadeInUpAnimation(element, delay, duration);
          break;
        case 'slide-in':
          slideInAnimation(element, delay, duration);
          break;
        case 'bounce-in':
          bounceInAnimation(element, delay, duration);
          break;
        case 'wave':
          waveAnimation(element, delay);
          break;
        case 'glow':
          glowAnimation(element, delay);
          break;
      }
    };

    if (triggerOnScroll) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runAnimation();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(element);
      return () => observer.disconnect();
    } else {
      runAnimation();
    }
  }, [text, animationType, delay, duration, triggerOnScroll]);

  return (
    <div ref={textRef} className={cn('inline-block', className)}>
      {children || text}
    </div>
  );
}

// Animation functions
function typewriterAnimation(element: HTMLElement, text: string, duration: number) {
  element.innerHTML = '';
  element.style.borderRight = '2px solid currentColor';
  
  const chars = text.split('');
  let currentIndex = 0;
  
  anime({
    targets: { value: 0 },
    value: chars.length,
    duration: duration,
    easing: 'linear',
    update: function(anim: any) {
      const progress = Math.floor(anim.animations[0].currentValue);
      if (progress !== currentIndex) {
        currentIndex = progress;
        element.innerHTML = chars.slice(0, currentIndex).join('');
      }
    },
    complete: function() {
      // Blinking cursor effect
      anime({
        targets: element,
        opacity: [1, 0.3, 1],
        duration: 600,
        easing: 'easeInOutSine',
        loop: 3,
        complete: function() {
          element.style.borderRight = 'none';
        }
      });
    }
  });
}

function fadeInUpAnimation(element: HTMLElement, delay: number, duration: number) {
  anime({
    targets: element,
    opacity: [0, 1],
    translateY: [30, 0],
    duration: duration,
    delay: delay,
    easing: 'easeOutCubic',
  });
}

function slideInAnimation(element: HTMLElement, delay: number, duration: number) {
  anime({
    targets: element,
    translateX: [-100, 0],
    opacity: [0, 1],
    duration: duration,
    delay: delay,
    easing: 'easeOutExpo',
  });
}

function bounceInAnimation(element: HTMLElement, delay: number, duration: number) {
  anime({
    targets: element,
    scale: [0, 1],
    opacity: [0, 1],
    duration: duration,
    delay: delay,
    easing: 'easeOutBounce',
  });
}

function waveAnimation(element: HTMLElement, delay: number) {
  const chars = element.textContent?.split('') || [];
  element.innerHTML = chars.map(char => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
  
  anime({
    targets: element.children,
    translateY: [0, -10, 0],
    duration: 600,
    delay: (el, i) => delay + (i * 50),
    easing: 'easeInOutSine',
  });
}

function glowAnimation(element: HTMLElement, delay: number) {
  // Enhanced glow with color transitions and more dramatic effects
  anime({
    targets: element,
    opacity: [0, 1],
    scale: [0.7, 1.1, 1],
    rotateX: [90, 0],
    filter: [
      'blur(0px) brightness(1) hue-rotate(0deg)',
      'blur(3px) brightness(1.8) hue-rotate(60deg)',
      'blur(1px) brightness(1.4) hue-rotate(120deg)',
      'blur(0px) brightness(1.2) hue-rotate(0deg)'
    ],
    textShadow: [
      '0 0 0px transparent',
      '0 0 30px rgba(59, 130, 246, 0.8), 0 0 40px rgba(168, 85, 247, 0.6)',
      '0 0 20px rgba(34, 197, 94, 0.7), 0 0 30px rgba(59, 130, 246, 0.5)',
      '0 0 15px rgba(59, 130, 246, 0.4)'
    ],
    duration: 1500,
    delay: delay,
    easing: 'easeOutElastic(1, .6)',
    complete: function() {
      // Add a subtle continuous glow pulse
      anime({
        targets: element,
        textShadow: [
          '0 0 15px rgba(59, 130, 246, 0.4)',
          '0 0 25px rgba(168, 85, 247, 0.6)',
          '0 0 15px rgba(59, 130, 246, 0.4)'
        ],
        duration: 2000,
        easing: 'easeInOutSine',
        loop: true,
      });
    },
  });
}
