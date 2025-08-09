
'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AnimatedText } from '@/components/ui/animated-text';
import { ParticleSystem } from '@/components/ui/particle-system';
import { skills, type Skill } from '@/content/data';

const skillCategories = [
  'Frontend',
  'Backend',
  'Databases',
  'DevOps',
  'AI',
] as const;

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate header
            anime({
              targets: '.skills-header > *',
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 800,
              delay: anime.stagger(200),
              easing: 'easeOutCubic',
            });

            // Animate skill categories with stagger
            anime({
              targets: '.skill-category',
              opacity: [0, 1],
              scale: [0.8, 1],
              rotateY: [90, 0],
              duration: 800,
              delay: anime.stagger(200, {start: 600}),
              easing: 'easeOutElastic(1, .8)',
            });

            // Animate individual skills
            setTimeout(() => {
              anime({
                targets: '.skill-item',
                opacity: [0, 1],
                translateX: [-20, 0],
                scale: [0.8, 1],
                duration: 600,
                delay: anime.stagger(50),
                easing: 'easeOutBack(1.7)',
              });
            }, 1000);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSkillHover = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      scale: 1.1,
      rotateY: [0, 10, 0],
      duration: 300,
      easing: 'easeOutQuart',
    });

    // Animate the icon
    anime({
      targets: e.currentTarget.querySelector('.skill-icon'),
      rotate: [0, 360],
      scale: [1, 1.2, 1],
      duration: 600,
      easing: 'easeOutElastic(1, .8)',
    });
  };

  const handleSkillLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      scale: 1,
      duration: 200,
      easing: 'easeOutQuart',
    });
  };

  const handleCategoryHover = (e: React.MouseEvent<HTMLDivElement>) => {
    // Glow effect
    anime({
      targets: e.currentTarget,
      boxShadow: [
        '0 0 0px rgba(147, 51, 234, 0)',
        '0 10px 30px rgba(147, 51, 234, 0.3)',
      ],
      duration: 300,
      easing: 'easeOutQuart',
    });

    // Float effect for title
    anime({
      targets: e.currentTarget.querySelector('.category-title'),
      translateY: [0, -2],
      duration: 200,
      easing: 'easeOutQuart',
    });
  };

  const handleCategoryLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      boxShadow: '0 0 0px rgba(147, 51, 234, 0)',
      duration: 300,
      easing: 'easeOutQuart',
    });

    anime({
      targets: e.currentTarget.querySelector('.category-title'),
      translateY: 0,
      duration: 200,
      easing: 'easeOutQuart',
    });
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20 sm:py-32 bg-card relative overflow-hidden">
      {/* Background effects */}
      <ParticleSystem 
        particleCount={25}
        particleColor="hsl(262, 52%, 57%)"
        particleSize={2}
        animationType="orbit"
        className="opacity-20"
      />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-20 w-24 h-24 border border-accent/20 rounded-lg floating-element-1" />
      <div className="absolute bottom-32 right-32 w-16 h-16 bg-primary/10 rounded-full floating-element-2" />
      <div className="absolute top-1/2 right-20 w-8 h-8 border-2 border-primary/30 transform rotate-45 floating-element-3" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="skills-header text-center mb-12">
          <div className="opacity-0">
            <AnimatedText
              text="My Tech Stack"
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
              animationType="glow"
              triggerOnScroll={false}
            />
          </div>
          <p className="text-muted-foreground mt-2 opacity-0">
            Technologies I'm proficient with and enjoy using.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category}
              className="skill-category p-6 rounded-lg border bg-background opacity-0 relative overflow-hidden"
              onMouseEnter={handleCategoryHover}
              onMouseLeave={handleCategoryLeave}
              style={{ transformOrigin: 'center' }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
              <h3 className="category-title text-xl font-semibold mb-4 text-primary relative z-10">
                {category}
              </h3>
              
              <div className="flex flex-wrap gap-4 relative z-10">
                <TooltipProvider>
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill: Skill, skillIndex) => (
                      <Tooltip key={skill.name} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <div 
                            className="skill-item flex items-center gap-3 p-3 rounded-md bg-card hover:bg-muted transition-colors cursor-pointer opacity-0 relative group"
                            onMouseEnter={handleSkillHover}
                            onMouseLeave={handleSkillLeave}
                            style={{ animationDelay: `${skillIndex * 100}ms` }}
                          >
                            <skill.icon className="skill-icon h-6 w-6 text-accent transition-all duration-300" />
                            <span className="font-medium text-foreground">
                              {skill.name}
                            </span>
                            
                            {/* Skill level indicator */}
                            <div className="absolute bottom-0 left-0 h-1 bg-primary/30 rounded-full overflow-hidden w-full">
                              <div 
                                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                                style={{ 
                                  width: `${skill.proficiency}%`,
                                  animationDelay: `${1200 + skillIndex * 100}ms`,
                                }}
                              />
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{skill.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                </TooltipProvider>
              </div>
              
              {/* Category number badge */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                {categoryIndex + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
