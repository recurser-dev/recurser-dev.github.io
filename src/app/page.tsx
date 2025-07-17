import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { SkillsMatrix } from '@/components/sections/SkillsMatrix';
import { ContactSection } from '@/components/sections/ContactSection';
import { AboutMeSection } from '@/components/sections/AboutMeSection';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutMeSection />
        <ProjectsGrid />
        <SkillsMatrix />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
