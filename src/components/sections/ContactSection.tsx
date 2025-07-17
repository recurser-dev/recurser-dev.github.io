
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Github, Linkedin, Twitter, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function ContactSection() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically handle form submission, e.g., via an API route.
    // For this demo, we'll just show a success toast.
    toast({
      title: 'Message Sent!',
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    (e.target as HTMLFormElement).reset();
  };

  const socialLinks = [
    {
      href: 'https://github.com',
      icon: <Github className="h-6 w-6" />,
      label: 'GitHub',
    },
    {
      href: 'https://linkedin.com',
      icon: <Linkedin className="h-6 w-6" />,
      label: 'LinkedIn',
    },
    {
      href: 'https://twitter.com',
      icon: <Twitter className="h-6 w-6" />,
      label: 'Twitter',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Get In Touch
          </h2>
          <p className="text-muted-foreground mt-2">
            Have a project in mind or just want to say hi? I'd love to hear
            from you.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Contact Me
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="glassmorphic"
              />
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="glassmorphic"
              />
              <Textarea
                name="message"
                placeholder="Your Message"
                required
                rows={5}
                className="glassmorphic"
              />
              <Button type="submit" className="w-full">
                <Send className="mr-2" /> Send Message
              </Button>
            </form>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Find me on
            </h3>
            <div className="flex flex-col gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <span className="p-3 rounded-full bg-card group-hover:bg-primary/20 transition-colors">
                    {link.icon}
                  </span>
                  <span className="font-medium text-lg">{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
