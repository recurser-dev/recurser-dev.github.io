
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    {
      href: 'https://github.com',
      icon: <Github className="h-5 w-5" />,
      label: 'GitHub',
    },
    {
      href: 'https://linkedin.com',
      icon: <Linkedin className="h-5 w-5" />,
      label: 'LinkedIn',
    },
    {
      href: 'https://twitter.com',
      icon: <Twitter className="h-5 w-5" />,
      label: 'Twitter',
    },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} DevCore. Built with passion.
        </p>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
