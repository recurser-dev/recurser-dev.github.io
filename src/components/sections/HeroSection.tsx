
'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  const greeting = "Hi, I'm Caleb 👋";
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

  const sentenceVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.15,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const floatingVariants = {
    animate: (i: number) => ({
      y: [0, -5, 0],
      transition: {
        delay: i * 0.1,
        duration: 2.5,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen text-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-20 animated-grid" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/80 to-transparent" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-lg max-h-lg rounded-full bg-primary/20 blur-3xl glow" />

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-foreground mb-4 h-20"
            variants={sentenceVariants}
            initial="hidden"
            animate="visible"
          >
            {greeting.split(' ').map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                variants={wordVariants}
                className="inline-block mr-3"
              >
                <motion.span
                  custom={index}
                  animate="animate"
                  variants={floatingVariants}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </motion.span>
            ))}
          </motion.h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 opacity-0 fade-in fade-in-delay-2">
            {tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-4 opacity-0 fade-in fade-in-delay-3">
            <div className="animated-border-button">
              <Button size="lg" asChild>
                <a
                  href="#projects"
                  onClick={(e) => handleScrollTo(e, 'projects')}
                >
                  View My Work
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
            <Button size="lg" variant="outline" asChild className="group">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                My Resume
                <Download className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
