
'use client';

import { useTypewriter } from '@/hooks/use-typewriter';
import { Button } from '@/components/ui/button';
import { ArrowRight, MoveRight } from 'lucide-react';

export function HeroSection() {
  const greeting = useTypewriter("Hi, I'm Caleb 👋", 100);
  const tagline = "I build sleek, modern, and professional applications.";

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen text-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/20 blur-3xl glow" />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 h-20 fade-in">
            <span className="text-primary">{greeting}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 fade-in fade-in-delay-1">
            {tagline}
          </p>
          <div className="flex justify-center gap-4 fade-in fade-in-delay-2">
            <Button size="lg" asChild>
              <a href="#projects">
                View My Work
                <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                My Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
