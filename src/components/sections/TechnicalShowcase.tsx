
'use client';
import React from 'react';
import { skills } from '@/content/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

// Make TypeScript happy about the model-viewer tag
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export function TechnicalShowcase() {
  const featuredSkills = skills.slice(0, 5);

  return (
    <section id="tech-showcase" className="py-20 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10 animated-grid opacity-50" />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Technical Showcase
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Exploring the intersection of design and technology. My skills span the full stack, enabling the creation of seamless and powerful applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-full min-h-[400px]">
            <model-viewer
              src="https://modelviewer.dev/shared-assets/models/abstract-sphere.glb"
              alt="An abstract 3D sphere"
              auto-rotate
              camera-controls
              disable-zoom
              style={{ width: '100%', height: '100%', position: 'absolute' }}
              interaction-prompt="none"
              exposure="0.8"
              shadow-intensity="1"
              ar={false}
            ></model-viewer>
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
             <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-transparent" />
             <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
             <div className="absolute inset-0 bg-gradient-to-l from-background via-transparent to-transparent" />
          </div>

          <div className="flex flex-col gap-6">
            {featuredSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="p-6 rounded-lg border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                style={{ animation: `fade-in-up 0.5s ${index * 0.1}s ease-out forwards`, opacity: 0 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <skill.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{skill.name}</h3>
                    <p className="text-muted-foreground text-sm">{skill.description}</p>
                  </div>
                </div>
              </div>
            ))}
             <Button size="lg" asChild className="mt-4 self-start">
              <a href="#skills">
                Explore All Skills
                <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
