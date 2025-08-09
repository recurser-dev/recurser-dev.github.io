'use client';

import React from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { useAnime, animePresets } from '@/hooks/use-anime';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps extends ButtonProps {
  animationType?: 'hover-lift' | 'hover-glow' | 'hover-shake' | 'hover-bounce' | 'pulse';
  glowColor?: string;
}

export function AnimatedButton({ 
  children, 
  className, 
  animationType = 'hover-lift',
  glowColor = '#9333ea',
  ...props 
}: AnimatedButtonProps) {
  const getAnimationConfig = () => {
    switch (animationType) {
      case 'hover-lift':
        return {
          scale: [1, 1.05, 1],
          translateY: [0, -2, 0],
          duration: 300,
          easing: 'easeInOutCubic',
          trigger: 'hover' as const,
        };
      case 'hover-glow':
        return {
          scale: [1, 1.02, 1],
          boxShadow: [
            `0 0 0px ${glowColor}00`,
            `0 0 20px ${glowColor}66`,
            `0 0 0px ${glowColor}00`
          ],
          duration: 600,
          easing: 'easeInOutSine',
          trigger: 'hover' as const,
        };
      case 'hover-shake':
        return {
          translateX: [0, -2, 2, -2, 2, 0],
          duration: 400,
          easing: 'easeInOutCubic',
          trigger: 'hover' as const,
        };
      case 'hover-bounce':
        return {
          scale: [1, 0.95, 1.05, 1],
          duration: 400,
          easing: 'easeOutBounce',
          trigger: 'hover' as const,
        };
      case 'pulse':
        return {
          scale: [1, 1.02, 1],
          duration: 2000,
          easing: 'easeInOutSine',
          loop: true,
          trigger: 'load' as const,
        };
      default:
        return animePresets.scaleIn;
    }
  };

  const { elementRef } = useAnime(getAnimationConfig());

  return (
    <Button
      ref={elementRef as any}
      className={cn('transition-all duration-200', className)}
      {...props}
    >
      {children}
    </Button>
  );
}
