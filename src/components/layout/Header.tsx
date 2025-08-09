
'use client';

import { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import { Code, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function AnimatedNavLink({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const linkRef = useRef<HTMLButtonElement>(null);

  const handleMouseEnter = () => {
    if (!linkRef.current) return;
    
    // Enhanced scale and glow effect
    anime({
      targets: linkRef.current,
      scale: 1.08,
      filter: ['brightness(1)', 'brightness(1.2)'],
      boxShadow: ['0 0 0 rgba(59, 130, 246, 0)', '0 0 20px rgba(59, 130, 246, 0.5)'],
      duration: 300,
      easing: 'easeOutQuart',
    });

    // Advanced text morphing with gradient effect
    anime({
      targets: linkRef.current.querySelector('span'),
      scale: [1, 1.15, 1.05],
      rotateX: [0, 5, 0],
      textShadow: ['0 0 0 rgba(59, 130, 246, 0)', '0 2px 8px rgba(59, 130, 246, 0.4)'],
      duration: 500,
      easing: 'easeOutElastic(1, .6)',
    });
  };

  const handleMouseLeave = () => {
    if (!linkRef.current) return;
    
    // Smooth return with enhanced easing
    anime({
      targets: linkRef.current,
      scale: 1,
      filter: 'brightness(1)',
      boxShadow: '0 0 0 rgba(59, 130, 246, 0)',
      duration: 400,
      easing: 'easeOutQuint',
    });

    // Return text to normal with bounce
    anime({
      targets: linkRef.current.querySelector('span'),
      scale: 1,
      rotateX: 0,
      textShadow: '0 0 0 rgba(59, 130, 246, 0)',
      duration: 350,
      easing: 'easeOutBack(1.7)',
    });
  };

  return (
    <div className="animated-border-button">
        <button
          ref={linkRef}
          onClick={onClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={cn(
            'relative flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors bg-card',
            isActive
              ? 'text-primary-foreground'
              : 'text-muted-foreground'
          )}
        >
          <span className={cn(
            'animated-rainbow-text',
            !isActive && 'group-hover:text-primary'
          )}>
            {label}
          </span>
          {isActive && (
            <motion.div
              layoutId="active-nav-pill"
              className="absolute inset-0 z-[-1] rounded-full bg-primary"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </button>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Initial header entrance animation
    if (headerRef.current) {
      anime({
        targets: headerRef.current,
        translateY: [-100, 0],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutExpo',
        delay: 500,
      });
    }

    // Logo bounce in
    if (logoRef.current) {
      anime({
        targets: logoRef.current,
        scale: [0.5, 1.2, 1],
        rotate: [0, 360, 0],
        duration: 1000,
        easing: 'easeOutElastic(1, .8)',
        delay: 800,
      });
    }

    // Nav links stagger animation
    anime({
      targets: '.nav-link',
      opacity: [0, 1],
      translateY: [-20, 0],
      scale: [0.8, 1],
      duration: 600,
      delay: anime.stagger(100, {start: 1000}),
      easing: 'easeOutBack(1.7)',
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', ...navLinks.map((l) => l.id)];
      let currentSection = 'hero';

      const offset = window.innerHeight * 0.4;

      for (const sectionId of sections) {
        const sectionEl = document.getElementById(sectionId);
        if (sectionEl && window.scrollY >= sectionEl.offsetTop - offset) {
          currentSection = sectionId;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
    setMobileMenuOpen(false);
  };

  const handleLogoHover = () => {
    if (!logoRef.current) return;
    
    anime({
      targets: logoRef.current.querySelector('.logo-icon'),
      rotate: [0, 360],
      scale: [1, 1.2, 1],
      duration: 600,
      easing: 'easeOutElastic(1, .8)',
    });

    anime({
      targets: logoRef.current.querySelector('.logo-text'),
      scale: [1, 1.1, 1],
      color: ['#9333ea', '#ec4899', '#9333ea'],
      duration: 400,
      easing: 'easeOutQuart',
    });
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 opacity-0',
        scrolled ? 'py-2 bg-background/80 backdrop-blur-lg shadow-lg' : 'py-4'
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button 
          ref={logoRef}
          onClick={(e) => handleNavLinkClick(e, 'hero')} 
          onMouseEnter={handleLogoHover}
          className="flex items-center gap-2 group"
        >
          <Code className="logo-icon h-8 w-8 text-primary transition-all duration-300" />
          <span className="logo-text text-xl font-bold text-foreground transition-all duration-300">DevCore</span>
        </button>

        <nav className="hidden md:flex items-center gap-2 p-1 rounded-full border border-border bg-card">
          {navLinks.map((link, index) => (
            <div key={link.id} className="nav-link opacity-0">
              <AnimatedNavLink
                label={link.label}
                isActive={activeSection === link.id}
                onClick={(e) => handleNavLinkClick(e, link.id)}
              />
            </div>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              // Add click animation
              anime({
                targets: event?.currentTarget,
                scale: [1, 0.9, 1],
                duration: 200,
                easing: 'easeOutQuart',
              });
            }}
            className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg shadow-lg"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <button
                  key={link.id}
                  onClick={(e) => {
                    handleNavLinkClick(e, link.id);
                    // Add click animation
                    anime({
                      targets: e.currentTarget,
                      scale: [1, 0.95, 1],
                      duration: 200,
                      easing: 'easeOutQuart',
                    });
                  }}
                  onMouseEnter={(e) => {
                    anime({
                      targets: e.currentTarget,
                      scale: 1.05,
                      duration: 200,
                      easing: 'easeOutQuart',
                    });
                  }}
                  onMouseLeave={(e) => {
                    anime({
                      targets: e.currentTarget,
                      scale: 1,
                      duration: 200,
                      easing: 'easeOutQuart',
                    });
                  }}
                  className={cn(
                    'text-lg text-center py-2 rounded-md transition-colors',
                    activeSection === link.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary'
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
