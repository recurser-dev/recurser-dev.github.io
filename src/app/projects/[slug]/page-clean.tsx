import { projects, type BlogContent } from '@/content/data';
import { notFound } from 'next/navigation';
import { use } from 'react';
import ProjectContent from './ProjectContent';

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectContent project={project} slug={slug} />;
}
