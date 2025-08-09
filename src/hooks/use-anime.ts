'use client';

import anime from 'animejs';
import { useEffect, useRef, useCallback } from 'react';

export interface AnimeOptions {
  trigger?: 'load' | 'scroll' | 'hover' | 'click' | 'manual';
  threshold?: number;
  [key: string]: any;
}

export function useAnime(options: AnimeOptions) {
  const elementRef = useRef<HTMLElement>(null);
  const animationRef = useRef<any>(null);

  const play = useCallback(() => {
    if (elementRef.current && !animationRef.current) {
      const { trigger, threshold, ...animeOptions } = options;
      animationRef.current = anime({
        targets: elementRef.current,
        ...animeOptions,
      });
    } else if (animationRef.current) {
      animationRef.current.restart();
    }
  }, [options]);

  const pause = useCallback(() => {
    if (animationRef.current) {
      animationRef.current.pause();
    }
  }, []);

  const reverse = useCallback(() => {
    if (animationRef.current) {
      animationRef.current.reverse();
    }
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const { trigger = 'load', threshold = 0.1 } = options;

    if (trigger === 'load') {
      play();
    } else if (trigger === 'scroll') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              play();
            }
          });
        },
        { threshold }
      );
      observer.observe(element);
      return () => observer.disconnect();
    } else if (trigger === 'hover') {
      const handleMouseEnter = () => play();
      const handleMouseLeave = () => reverse();
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    } else if (trigger === 'click') {
      element.addEventListener('click', play);
      return () => element.removeEventListener('click', play);
    }
  }, [options, play, reverse]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        animationRef.current.pause();
      }
    };
  }, []);

  return { elementRef, play, pause, reverse, animation: animationRef.current };
}

export function useAnimeTimeline() {
  const timelineRef = useRef<any>(null);

  const createTimeline = useCallback((params?: any) => {
    timelineRef.current = anime.timeline(params);
    return timelineRef.current;
  }, []);

  const play = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.play();
    }
  }, []);

  const pause = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.pause();
    }
  }, []);

  const restart = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.restart();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.pause();
      }
    };
  }, []);

  return { createTimeline, play, pause, restart, timeline: timelineRef.current };
}

// Utility functions for common animations
export const animePresets = {
  fadeInUp: {
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 800,
    easing: 'easeOutCubic',
  },
  fadeInDown: {
    opacity: [0, 1],
    translateY: [-30, 0],
    duration: 800,
    easing: 'easeOutCubic',
  },
  fadeInLeft: {
    opacity: [0, 1],
    translateX: [-30, 0],
    duration: 800,
    easing: 'easeOutCubic',
  },
  fadeInRight: {
    opacity: [0, 1],
    translateX: [30, 0],
    duration: 800,
    easing: 'easeOutCubic',
  },
  scaleIn: {
    opacity: [0, 1],
    scale: [0.8, 1],
    duration: 600,
    easing: 'easeOutElastic(1, .8)',
  },
  slideInUp: {
    translateY: ['100%', 0],
    duration: 800,
    easing: 'easeOutExpo',
  },
  rotateIn: {
    opacity: [0, 1],
    rotate: [-180, 0],
    scale: [0.8, 1],
    duration: 800,
    easing: 'easeOutBack(1.7)',
  },
  bounceIn: {
    opacity: [0, 1],
    scale: [0, 1],
    duration: 800,
    easing: 'easeOutBounce',
  },
  morphText: {
    scale: [1, 1.05, 1],
    duration: 1000,
    easing: 'easeInOutSine',
  },
  glowPulse: {
    scale: [1, 1.02, 1],
    filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)'],
    duration: 2000,
    easing: 'easeInOutSine',
    loop: true,
  },
  float: {
    translateY: [0, -10, 0],
    duration: 3000,
    easing: 'easeInOutSine',
    loop: true,
  },
  typewriter: (text: string) => ({
    opacity: 1,
    duration: text.length * 50,
    easing: 'linear',
  }),
};
