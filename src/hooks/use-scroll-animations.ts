'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

export function useScrollAnimations() {
  const elementsRef = useRef<HTMLElement[]>([]);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            
            // Get animation type from data attribute
            const animationType = element.dataset.scrollAnimation || 'fadeUp';
            
            switch (animationType) {
              case 'fadeUp':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  translateY: [80, 0],
                  duration: 800,
                  easing: 'easeOutQuart',
                });
                break;
                
              case 'spectacular':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  translateY: [100, 0],
                  rotateX: [45, 0],
                  scale: [0.8, 1.05, 1],
                  filter: ['blur(20px)', 'blur(0px)'],
                  boxShadow: [
                    '0 0 0 rgba(59, 130, 246, 0)',
                    '0 20px 60px rgba(59, 130, 246, 0.3)',
                    '0 10px 30px rgba(59, 130, 246, 0.15)'
                  ],
                  duration: 1200,
                  easing: 'easeOutExpo',
                });
                break;
                
              case 'slideLeft':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  translateX: [-100, 0],
                  rotateY: [45, 0],
                  duration: 1000,
                  easing: 'easeOutElastic(1, .8)',
                });
                break;
                
              case 'slideRight':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  translateX: [100, 0],
                  rotateY: [-45, 0],
                  duration: 1000,
                  easing: 'easeOutElastic(1, .8)',
                });
                break;
                
              case 'bounce':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  translateY: [100, 0],
                  scale: [0.3, 1.2, 1],
                  duration: 1000,
                  easing: 'easeOutBounce',
                });
                break;
                
              case 'rotate':
                anime({
                  targets: element,
                  opacity: [0, 1],
                  rotateZ: [180, 0],
                  scale: [0.5, 1],
                  duration: 1000,
                  easing: 'easeOutElastic(1, .6)',
                });
                break;
                
              case 'stagger':
                const children = element.children;
                anime({
                  targets: children,
                  opacity: [0, 1],
                  translateY: [50, 0],
                  scale: [0.8, 1],
                  duration: 600,
                  delay: anime.stagger(150),
                  easing: 'easeOutQuart',
                });
                break;
            }
            
            observer.unobserve(element);
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    
    // Observe all elements with scroll animation
    const animatedElements = document.querySelectorAll('[data-scroll-animation]');
    animatedElements.forEach((el) => observer.observe(el as HTMLElement));
    
    return () => observer.disconnect();
  }, []);
  
  return null;
}
