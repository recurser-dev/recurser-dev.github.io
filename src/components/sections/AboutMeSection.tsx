
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import anime from 'animejs';
import { Download } from 'lucide-react';
import { AnimatedText } from '@/components/ui/animated-text';
import { ParticleSystem } from '@/components/ui/particle-system';

export function AboutMeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate the image with a cool entrance
            anime({
              targets: '.about-image',
              scale: [0.8, 1],
              opacity: [0, 1],
              rotate: [15, 0],
              duration: 1000,
              easing: 'easeOutElastic(1, .8)',
              delay: 200,
            });

            // Animate text content with stagger
            anime({
              targets: '.about-text > *',
              opacity: [0, 1],
              translateX: [50, 0],
              duration: 800,
              delay: anime.stagger(200, {start: 600}),
              easing: 'easeOutCubic',
            });

            // Animate the border frame
            anime({
              targets: '.about-border',
              rotate: [-10, -3],
              scale: [0.9, 1],
              opacity: [0, 1],
              duration: 1200,
              delay: 800,
              easing: 'easeOutBack(1.7)',
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleImageHover = () => {
    anime({
      targets: '.about-image img',
      scale: [1, 1.05],
      duration: 300,
      easing: 'easeOutQuart',
    });
    
    anime({
      targets: '.about-border',
      rotate: ['-3deg', '0deg'],
      scale: [1, 1.02],
      duration: 300,
      easing: 'easeOutQuart',
    });
  };

  const handleImageLeave = () => {
    anime({
      targets: '.about-image img',
      scale: [1.05, 1],
      duration: 300,
      easing: 'easeOutQuart',
    });
    
    anime({
      targets: '.about-border',
      rotate: ['0deg', '-3deg'],
      scale: [1.02, 1],
      duration: 300,
      easing: 'easeOutQuart',
    });
  };

  return (
    <section id="about" ref={sectionRef} className="py-20 sm:py-32 bg-card relative overflow-hidden">
      {/* Background particles */}
      <ParticleSystem 
        particleCount={20}
        particleColor="hsl(292, 100%, 50%)"
        particleSize={3}
        animationType="float"
        className="opacity-30"
      />
      
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-20 h-20 border border-accent/30 rounded-full floating-element-1" />
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-primary/10 rounded-lg floating-element-2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1">
            <div 
              className="relative aspect-square w-full max-w-sm mx-auto"
              onMouseEnter={handleImageHover}
              onMouseLeave={handleImageLeave}
            >
              <div className="about-image opacity-0 relative w-full h-full">
                <Image
                  src="https://placehold.co/400x400.png"
                  alt="Caleb"
                  fill
                  className="rounded-lg object-cover shadow-2xl transition-all duration-300"
                  data-ai-hint="professional headshot"
                />
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="about-border absolute -inset-2 rounded-lg border-2 border-primary/50 -rotate-3 opacity-0" />
              
              {/* Floating elements around image */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent/80 rounded-full floating-element-3" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 border-2 border-primary/60 rounded-full floating-element-4" />
            </div>
          </div>
          
          <div className="md:col-span-2 about-text">
            <div className="opacity-0">
              <AnimatedText
                text="About Me"
                className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-glow"
                animationType="glow"
                triggerOnScroll={false}
              />
            </div>
            
            <div className="opacity-0">
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                I'm a passionate Full-Stack Developer with a knack for creating
                sleek, efficient, and user-friendly applications. With a strong
                foundation in both frontend and backend technologies, I thrive on
                turning complex problems into elegant solutions.
              </p>
            </div>
            
            <div className="opacity-0">
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                When I'm not coding, you can find me exploring the latest tech
                trends, contributing to open-source projects, or enjoying a good
                cup of coffee. I'm always eager to learn and take on new
                challenges.
              </p>
            </div>
            
            <div className="opacity-0">
              <button 
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-full px-8 py-3 hover:scale-105 hover:shadow-lg group"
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
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Download size={16} className="group-hover:animate-bounce" />
                  My Resume
                </a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
