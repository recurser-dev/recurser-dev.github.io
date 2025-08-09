
'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { AnimatedText } from '@/components/ui/animated-text';
import { ParticleSystem } from '@/components/ui/particle-system';

export function HeroSection() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const greeting = "Hi, I'm Caleb";
  const [displayText, setDisplayText] = useState("");
  const tagline = 'I build sleek, modern, and professional applications.';

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    // Animated background grid
    if (backgroundRef.current) {
      anime({
        targets: backgroundRef.current,
        opacity: [0, 1],
        duration: 2000,
        easing: 'easeInOutQuad',
      });
    }

    // Hero entrance animation
    if (heroRef.current) {
      const tl = anime.timeline({
        easing: 'easeOutExpo',
        duration: 750
      });

      tl.add({
        targets: '.hero-title',
        scale: [0.8, 1],
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(100),
      })
      .add({
        targets: '.hero-subtitle',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
      }, '-=400')
      .add({
        targets: '.hero-cta',
        scale: [0.8, 1],
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
      }, '-=300');
    }

    // Floating elements animation
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
      anime({
        targets: element,
        translateY: [0, -10, 0],
        rotate: [0, 5, 0],
        duration: 3000 + index * 200,
        delay: index * 300,
        easing: 'easeInOutSine',
        loop: true,
      });
    });

  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex items-center justify-center min-h-screen text-center overflow-hidden"
    >
      {/* Animated Background */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 -z-20 opacity-0"
      >
        <div className="absolute inset-0 animated-grid" />
        <ParticleSystem 
          particleCount={30}
          particleColor="hsl(262, 52%, 57%)"
          particleSize={2}
          animationType="float"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-20 floating-element">
        <div className="w-16 h-16 border border-primary/30 rotate-45 rounded-lg" />
      </div>
      <div className="absolute top-32 right-32 floating-element">
        <div className="w-8 h-8 bg-accent/20 rounded-full" />
      </div>
      <div className="absolute bottom-32 left-32 floating-element">
        <div className="w-12 h-12 border-2 border-accent/40 rounded-full" />
      </div>
      <div className="absolute bottom-20 right-20 floating-element">
        <div className="w-6 h-6 bg-primary/30 transform rotate-45" />
      </div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Title with Staggered Animation */}
          <div className="hero-title mb-6">
            <AnimatedText
              text={greeting}
              className="text-5xl md:text-7xl font-bold text-foreground mb-4 hero-title-text"
              animationType="wave"
              triggerOnScroll={false}
            />
          </div>
          
          {/* Subtitle */}
          <div className="hero-subtitle opacity-0 mb-8">
            <AnimatedText
              text={tagline}
              className="text-xl md:text-2xl text-muted-foreground"
              animationType="typewriter"
              duration={2000}
              triggerOnScroll={false}
            />
          </div>
          
          {/* Call to Action Buttons */}
          <div className="hero-cta opacity-0">
            <div className="flex flex-wrap justify-center gap-6">
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-3 hover:scale-105 hover:shadow-lg group"
                onMouseEnter={(e) => {
                  anime({
                    targets: e.currentTarget,
                    scale: 1.05,
                    boxShadow: '0 10px 25px rgba(147, 51, 234, 0.3)',
                    duration: 200,
                    easing: 'easeOutQuart',
                  });
                }}
                onMouseLeave={(e) => {
                  anime({
                    targets: e.currentTarget,
                    scale: 1,
                    boxShadow: '0 0 0px rgba(147, 51, 234, 0)',
                    duration: 200,
                    easing: 'easeOutQuart',
                  });
                }}
              >
                <a href="#projects" onClick={(e) => handleScrollTo(e, 'projects')} className="flex items-center gap-2">
                  View My Work
                </a>
              </button>
              
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-full px-8 py-3 hover:scale-105 hover:shadow-lg group"
                onMouseEnter={(e) => {
                  anime({
                    targets: e.currentTarget,
                    scale: 1.05,
                    translateY: -2,
                    duration: 200,
                    easing: 'easeOutQuart',
                  });
                }}
                onMouseLeave={(e) => {
                  anime({
                    targets: e.currentTarget,
                    scale: 1,
                    translateY: 0,
                    duration: 200,
                    easing: 'easeOutQuart',
                  });
                }}
              >
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Download Resume
                </a>
              </button>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="scroll-indicator animate-bounce">
              <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-primary/60 rounded-full mt-2 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
