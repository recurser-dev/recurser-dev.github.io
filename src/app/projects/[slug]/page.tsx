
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
import { useEffect, useState } from 'react';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

function CodeSnippet({ code, lang }: { code: string, lang: string }) {
  return (
    <div className="my-6 rounded-lg bg-card border border-border overflow-hidden">
      <div className="px-4 py-2 bg-muted text-xs text-muted-foreground flex justify-between items-center">
        <span>{lang}</span>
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
  const { slug } = params;
  const project = projects.find((p) => p.slug === slug);
  const [blogContent, setBlogContent] = useState<BlogContent[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      import(`@/content/projects/${slug}`)
        .then(module => {
          setBlogContent(module.blogContent);
        })
        .catch(err => {
          console.error("Failed to load project content", err);
          // If content doesn't exist, we can leave blogContent as null
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) {
    // Optional: Add a loading skeleton here
    return (
        <div className="bg-background min-h-screen">
          <div className="container mx-auto px-4 py-12 md:py-20">
             <div className="max-w-4xl mx-auto">
                <p>Loading project details...</p>
             </div>
          </div>
        </div>
    );
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
            <Link href="/#projects" className="flex items-center gap-2 mb-8 text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft size={18} />
                Back to Projects
            </Link>

          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github /> GitHub
                </a>
              </Button>
              {project.liveUrl && (
                <Button asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink /> Live Demo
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
                    <div className="space-y-12">
                    {blogContent.map((item, index) => {
                        if (item.type === 'paragraph') {
                        return <p key={index} className="text-lg text-muted-foreground leading-relaxed">{item.content}</p>;
                        }
                        if (item.type === 'image') {
                        return (
                            <div key={index} className="my-6">
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    width={1200}
                                    height={675}
                                    className="rounded-lg object-cover border border-border"
                                    data-ai-hint={item.aiHint}
                                />
                                {item.caption && <p className="text-center text-sm text-muted-foreground mt-2">{item.caption}</p>}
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
