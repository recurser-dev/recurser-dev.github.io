import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { SkillsMatrix } from '@/components/sections/SkillsMatrix';
import { ContactSection } from '@/components/sections/ContactSection';
import { TechnicalShowcase } from '@/components/sections/TechnicalShowcase';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsGrid />
        <SkillsMatrix />
        <TechnicalShowcase />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
