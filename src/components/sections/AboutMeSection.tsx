
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export function AboutMeSection() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1">
            <div className="relative aspect-square w-full max-w-sm mx-auto">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Caleb"
                fill
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint="professional headshot"
              />
              <div className="absolute -inset-2 rounded-lg border-2 border-primary/50 -rotate-3 transition-transform duration-300 hover:rotate-0" />
            </div>
          </div>
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <p className="text-muted-foreground mb-4 text-lg">
              I'm a passionate Full-Stack Developer with a knack for creating
              sleek, efficient, and user-friendly applications. With a strong
              foundation in both frontend and backend technologies, I thrive on
              turning complex problems into elegant solutions.
            </p>
            <p className="text-muted-foreground mb-6 text-lg">
              When I'm not coding, you can find me exploring the latest tech
              trends, contributing to open-source projects, or enjoying a good
              cup of coffee. I'm always eager to learn and take on new
              challenges.
            </p>
            <Button size="lg" asChild variant="outline">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                My Resume
                <Download />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
