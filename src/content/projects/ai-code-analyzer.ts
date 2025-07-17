import type { BlogContent } from '@/content/data';

export const blogContent: BlogContent[] = [
    {
        type: 'paragraph',
        content: 'This project started with the goal of making code reviews more efficient. I wanted to build a tool that could automatically flag potential issues, allowing developers to focus on the more complex, architectural aspects of a review.'
    },
    {
        type: 'image',
        src: 'https://placehold.co/1200x675.png',
        alt: 'Architecture Diagram',
        caption: 'The initial architecture diagram for the microservices-based backend.',
        aiHint: 'architecture diagram'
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
];
