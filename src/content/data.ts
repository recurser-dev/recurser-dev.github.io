
import {
  Code,
  Database,
  Server,
  Cloud,
  BrainCircuit,
  LayoutPanelLeft,
  type LucideIcon,
} from 'lucide-react';

export type BlogContent = 
  | { type: 'paragraph'; content: string }
  | { type: 'image'; src: string; alt: string; caption?: string; aiHint?: string }
  | { type: 'code'; lang: string; content: string };


export interface Project {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  aiHint: string;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  description: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'DevOps' | 'AI';
  proficiency: number; // 0-100
}

export const projects: Project[] = [
  {
    title: 'AI-Powered Code Analyzer',
    slug: 'ai-code-analyzer',
    description:
      'A web application that leverages machine learning to analyze code repositories for quality, security vulnerabilities, and performance bottlenecks.',
    tags: ['React', 'Next.js', 'AI', 'Tailwind CSS', 'TypeScript'],
    image: 'https://placehold.co/600x400.png',
    aiHint: 'code analysis',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    title: 'Real-time Collaborative Whiteboard',
    slug: 'real-time-whiteboard',
    description:
      'A collaborative whiteboard application that allows multiple users to draw and share ideas in real-time, built with WebSockets and modern frontend tech.',
    tags: ['React', 'Node.js', 'WebSocket', 'Canvas'],
    image: 'https://placehold.co/600x400.png',
    aiHint: 'collaboration tool',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    title: 'Serverless Automation Platform',
    slug: 'serverless-automation',
    description:
      'A platform for creating and managing automated workflows using serverless functions, triggered by various events from cloud services.',
    tags: ['Serverless', 'AWS Lambda', 'Node.js', 'Automation'],
    image: 'https://placehold.co/600x400.png',
    aiHint: 'cloud automation',
    githubUrl: 'https://github.com',
  },
  {
    title: 'E-commerce Storefront',
    slug: 'ecommerce-storefront',
    description:
      'A high-performance e-commerce storefront with a focus on user experience, built with a headless CMS and static site generation for speed.',
    tags: ['Next.js', 'Stripe', 'Headless CMS', 'GraphQL'],
    image: 'https://placehold.co/600x400.png',
    aiHint: 'online store',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
];

export const skills: Skill[] = [
  {
    name: 'React & Next.js',
    icon: Code,
    category: 'Frontend',
    description: 'Building modern, performant, and scalable web applications.',
    proficiency: 95,
  },
  {
    name: 'TypeScript',
    icon: Code,
    category: 'Frontend',
    description: 'Enhancing code quality and maintainability with static types.',
    proficiency: 90,
  },
  {
    name: 'Tailwind CSS',
    icon: LayoutPanelLeft,
    category: 'Frontend',
    description: 'Rapidly building custom user interfaces with a utility-first approach.',
    proficiency: 88,
  },
  {
    name: 'Node.js & Express',
    icon: Server,
    category: 'Backend',
    description: 'Developing robust and efficient server-side applications and APIs.',
    proficiency: 85,
  },
  {
    name: 'Python & FastAPI',
    icon: Server,
    category: 'Backend',
    description: 'Creating high-performance APIs with Python and modern tooling.',
    proficiency: 82,
  },
  {
    name: 'PostgreSQL',
    icon: Database,
    category: 'Databases',
    description: 'Designing and managing complex relational database schemas.',
    proficiency: 80,
  },
  {
    name: 'MongoDB',
    icon: Database,
    category: 'Databases',
    description: 'Working with flexible, NoSQL databases for modern applications.',
    proficiency: 75,
  },
  {
    name: 'Docker & Kubernetes',
    icon: Cloud,
    category: 'DevOps',
    description: 'Containerizing applications and orchestrating deployments at scale.',
    proficiency: 78,
  },
  {
    name: 'AWS & Serverless',
    icon: Cloud,
    category: 'DevOps',
    description: 'Leveraging cloud infrastructure and serverless architectures.',
    proficiency: 73,
  },
  {
    name: 'GenAI & LangChain',
    icon: BrainCircuit,
    category: 'AI',
    description: 'Building applications with Large Language Models and AI frameworks.',
    proficiency: 85,
  },
];
