import { projects } from '@/content/data';
import ProjectPageClient from './ProjectPageClient';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: Props) {
  return <ProjectPageClient params={params} />;
}
