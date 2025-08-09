
'use client';
import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import anime from 'animejs';
import { Github, ExternalLink, Filter, ArrowRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projects, type Project } from '@/content/data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

export function ProjectsGrid() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filteredProjects = useMemo(() => {
    if (selectedTags.length === 0) return projects;
    return projects.filter((project) =>
      selectedTags.every((tag) => project.tags.includes(tag))
    );
  }, [selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <section id="projects" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              My Work
            </h2>
            <p className="text-muted-foreground">
              A selection of projects I've built.
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2" />
                Filter
                {selectedTags.length > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {selectedTags.length}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              {allTags.map((tag) => (
                <DropdownMenuCheckboxItem
                  key={tag}
                  checked={selectedTags.includes(tag)}
                  onCheckedChange={() => toggleTag(tag)}
                >
                  {tag}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: Project, index: number) => (
            <Card
              key={project.slug}
              className="group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 h-full border border-border/20 hover:border-primary/40 bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => {
                anime({
                  targets: `[data-card="${project.slug}"] .card-glow`,
                  opacity: [0, 1],
                  scale: [0.8, 1],
                  duration: 300,
                  easing: 'easeOutQuart',
                });
              }}
              onMouseLeave={() => {
                anime({
                  targets: `[data-card="${project.slug}"] .card-glow`,
                  opacity: [1, 0],
                  scale: [1, 0.8],
                  duration: 300,
                  easing: 'easeOutQuart',
                });
              }}
              data-card={project.slug}
            >
              {/* Spectacular glow effect */}
              <div className="card-glow absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/20 to-green-500/20 opacity-0 pointer-events-none" />
              
              <Link href={`/projects/${project.slug}`} passHref className="flex flex-col flex-grow relative z-10">
                <CardHeader className="p-0">
                  <div className="aspect-video relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1 filter group-hover:brightness-110 group-hover:contrast-105"
                      data-ai-hint={project.aiHint}
                    />
                    {/* Animated border */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 transition-all duration-300" />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tag} 
                        variant="secondary" 
                        className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-105 hover:shadow-md"
                        style={{ animationDelay: `${tagIndex * 50}ms` }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <span className="text-sm text-primary font-semibold flex items-center gap-1">
                      Read More <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </CardFooter>
              </Link>
              <CardFooter className="flex justify-end pt-0">
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" asChild>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github />
                    </a>
                  </Button>
                  {project.liveUrl && (
                    <Button variant="ghost" size="icon" asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink />
                      </a>
                    </Button>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}