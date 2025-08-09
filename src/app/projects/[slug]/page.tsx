
'use client'

import { projects, type BlogContent } from '@/content/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useEffect, useState, useRef, use } from 'react';
import anime from 'animejs';

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function CodeSnippet({ code, lang }: { code: string, lang: string }) {
  return (
    <div className="code-snippet my-8 rounded-xl bg-gradient-to-br from-card/50 to-card border border-border/50 overflow-hidden opacity-0 hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
      <div className="px-6 py-3 bg-gradient-to-r from-muted/80 to-muted text-sm text-muted-foreground flex justify-between items-center border-b border-border/50">
        <span className="font-mono font-semibold">{lang}</span>
        <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
          Copy
        </Button>
      </div>
      <pre className="p-4 text-sm overflow-x-auto">
        <code className={`language-${lang}`}>{code}</code>
      </pre>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);
  const [blogContent, setBlogContent] = useState<BlogContent[] | null>(null);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (slug) {
      import(`@/content/projects/${slug}`)
        .then(module => {
          setBlogContent(module.blogContent);
        })
        .catch(err => {
          console.error("Failed to load project content", err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [slug]);

  // Spectacular entrance animations
  useEffect(() => {
    if (!loading && pageRef.current) {
      const timeline = anime.timeline({
        easing: 'easeOutExpo',
      });

      // Hero section entrance with 3D effects
      timeline
        .add({
          targets: '.project-hero',
          opacity: [0, 1],
          translateY: [100, 0],
          rotateX: [45, 0],
          scale: [0.8, 1],
          filter: ['blur(20px)', 'blur(0px)'],
          duration: 1200,
        })
        .add({
          targets: '.project-title',
          opacity: [0, 1],
          translateY: [50, 0],
          rotateY: [90, 0],
          textShadow: [
            '0 0 0 transparent',
            '0 0 30px rgba(59, 130, 246, 0.6)',
            '0 0 15px rgba(59, 130, 246, 0.3)'
          ],
          duration: 800,
        }, '-=600')
        .add({
          targets: '.project-badge',
          scale: [0, 1.2, 1],
          opacity: [0, 1],
          rotateZ: [180, 0],
          duration: 600,
          delay: anime.stagger(100),
        }, '-=400')
        .add({
          targets: '.project-button',
          scale: [0, 1],
          opacity: [0, 1],
          translateX: [-50, 0],
          duration: 500,
          delay: anime.stagger(150),
        }, '-=200');

      // Scroll-triggered animations for content sections
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target;
              
              if (target.classList.contains('project-section')) {
                anime({
                  targets: target,
                  opacity: [0, 1],
                  translateY: [80, 0],
                  rotateX: [30, 0],
                  scale: [0.9, 1],
                  filter: ['blur(10px)', 'blur(0px)'],
                  duration: 1000,
                  easing: 'easeOutExpo',
                });
              }
              
              if (target.classList.contains('code-snippet')) {
                anime({
                  targets: target,
                  opacity: [0, 1],
                  translateX: [-100, 0],
                  rotateY: [45, 0],
                  boxShadow: [
                    '0 0 0 rgba(59, 130, 246, 0)',
                    '0 10px 40px rgba(59, 130, 246, 0.3)',
                    '0 5px 20px rgba(59, 130, 246, 0.2)'
                  ],
                  duration: 800,
                  easing: 'easeOutQuart',
                });
              }
            }
          });
        },
        { threshold: 0.2 }
      );

      // Observe all animatable elements
      const sections = pageRef.current.querySelectorAll('.project-section, .code-snippet');
      sections.forEach((section) => observer.observe(section));

      return () => observer.disconnect();
    }
  }, [loading]);

  if (loading) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <div className="absolute top-2 left-2 w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin animate-reverse"></div>
          <div className="absolute top-4 left-4 w-12 h-12 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!project) {
    notFound();
  }

  return (
    <div ref={pageRef} className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
            <Link href="/#projects" className="flex items-center gap-2 mb-8 text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105">
                <ArrowLeft size={18} />
                Back to Projects
            </Link>

          <header className="project-hero mb-12 opacity-0">
            <h1 className="project-title text-4xl md:text-6xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary via-purple-500 to-green-500 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="project-badge text-sm px-3 py-1 opacity-0 hover:scale-110 transition-transform duration-200">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="project-button opacity-0 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 rounded-full" asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2" /> GitHub
                </a>
              </Button>
              {project.liveUrl && (
                <Button className="project-button opacity-0 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 rounded-full" asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2" /> Live Demo
                  </a>
                </Button>
              )}
            </div>
          </header>

          <main>
             <div className="aspect-video relative overflow-hidden rounded-lg mb-12 border border-border">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.aiHint}
                />
            </div>
            
            {blogContent && blogContent.length > 0 && (
                <>
                    <h2 className="text-3xl font-bold text-foreground mb-8 border-b border-border pb-2">Development Log</h2>
                    <div className="space-y-16">
                    {blogContent.map((item, index) => {
                        if (item.type === 'paragraph') {
                        return (
                          <div key={index} className="project-section opacity-0">
                            <p className="text-lg text-muted-foreground leading-relaxed">{item.content}</p>
                          </div>
                        );
                        }
                        if (item.type === 'image') {
                        return (
                            <div key={index} className="project-section opacity-0 my-10">
                                <div className="relative group overflow-hidden rounded-2xl">
                                  <Image
                                      src={item.src}
                                      alt={item.alt}
                                      width={1200}
                                      height={675}
                                      className="rounded-2xl object-cover border border-border/50 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-primary/20"
                                      data-ai-hint={item.aiHint}
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                                </div>
                                {item.caption && <p className="text-center text-sm text-muted-foreground mt-4 italic">{item.caption}</p>}
                            </div>
                        );
                        }
                        if (item.type === 'code') {
                        return <CodeSnippet key={index} code={item.content} lang={item.lang} />;
                        }
                        return null;
                    })}
                    </div>
                </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
