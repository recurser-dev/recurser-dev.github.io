'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { SkillsMatrix } from '@/components/sections/SkillsMatrix';
import { ContactSection } from '@/components/sections/ContactSection';
import { AboutMeSection } from '@/components/sections/AboutMeSection';
import { PageLoader } from '@/components/ui/page-loader';
import { FloatingParticles } from '@/components/ui/floating-particles';
import { useScrollAnimations } from '@/hooks/use-scroll-animations';
import { useMouseEffects } from '@/hooks/use-mouse-effects';

export default function Home() {
  useScrollAnimations();
  useMouseEffects();
  
  return (
    <>
      <PageLoader />
      <FloatingParticles />
      <div className="relative z-10">
        <Header />
        <main className="flex-grow">
          <HeroSection />
          <div data-scroll-animation="spectacular">
            <AboutMeSection />
          </div>
          <div data-scroll-animation="spectacular">
            <ProjectsGrid />
          </div>
          <div data-scroll-animation="spectacular">
            <SkillsMatrix />
          </div>
          <div data-scroll-animation="spectacular">
            <ContactSection />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
