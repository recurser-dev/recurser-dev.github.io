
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
  | { type: 'image'; src: string; alt: string; caption?: string }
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
  blogContent?: BlogContent[];
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  description: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'DevOps' | 'AI';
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
    blogContent: [
        {
            type: 'paragraph',
            content: 'This project started with the goal of making code reviews more efficient. I wanted to build a tool that could automatically flag potential issues, allowing developers to focus on the more complex, architectural aspects of a review.'
        },
        {
            type: 'image',
            src: 'https://placehold.co/1200x675.png',
            alt: 'Architecture Diagram',
            caption: 'The initial architecture diagram for the microservices-based backend.'
        },
        {
            type: 'paragraph',
            content: 'The core of the application is a set of services that clone a Git repository, traverse the file tree, and pass code snippets to a large language model for analysis. The prompt engineering was the most challenging part, requiring careful iteration to get consistent, high-quality feedback from the AI.'
        },
        {
            type: 'code',
            lang: 'typescript',
            content: `
async function analyzeRepository(repoUrl: string) {
  // 1. Clone the repository to a temporary directory
  const localPath = await cloneRepo(repoUrl);

  // 2. Walk through the files
  for await (const file of walk(localPath)) {
    if (isCodeFile(file)) {
      const content = await Deno.readTextFile(file);
      
      // 3. Send to AI for analysis
      const analysis = await getAiAnalysis(content);
      
      // 4. Store the results
      await db.saveAnalysis(file, analysis);
    }
  }
}`
        },
        {
            type: 'paragraph',
            content: 'The frontend is built with Next.js and Tailwind CSS, providing a clean and responsive interface to view the analysis results. It was important to present the information clearly, so I spent a good amount of time on the UI/UX, using charts and color-coding to highlight issues.'
        }
    ]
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
  },
  {
    name: 'TypeScript',
    icon: Code,
    category: 'Frontend',
    description: 'Enhancing code quality and maintainability with static types.',
  },
  {
    name: 'Tailwind CSS',
    icon: LayoutPanelLeft,
    category: 'Frontend',
    description: 'Rapidly building custom user interfaces with a utility-first approach.',
  },
  {
    name: 'Node.js & Express',
    icon: Server,
    category: 'Backend',
    description: 'Developing robust and efficient server-side applications and APIs.',
  },
  {
    name: 'Python & FastAPI',
    icon: Server,
    category: 'Backend',
    description: 'Creating high-performance APIs with Python and modern tooling.',
  },
  {
    name: 'PostgreSQL',
    icon: Database,
    category: 'Databases',
    description: 'Designing and managing complex relational database schemas.',
  },
  {
    name: 'MongoDB',
    icon: Database,
    category: 'Databases',
    description: 'Working with flexible, NoSQL databases for modern applications.',
  },
  {
    name: 'Docker & Kubernetes',
    icon: Cloud,
    category: 'DevOps',
    description: 'Containerizing applications and orchestrating deployments at scale.',
  },
  {
    name: 'AWS & Serverless',
    icon: Cloud,
    category: 'DevOps',
    description: 'Leveraging cloud infrastructure and serverless architectures.',
  },
  {
    name: 'GenAI & LangChain',
    icon: BrainCircuit,
    category: 'AI',
    description: 'Building applications with Large Language Models and AI frameworks.',
  },
];
