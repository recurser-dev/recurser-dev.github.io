import type { BlogContent } from '@/content/data';

export const blogContent: BlogContent[] = [
    {
        type: 'paragraph',
        content: 'Performance was the number one priority for this e-commerce project. We used Next.js with Static Site Generation (SSG) to pre-render all product pages, resulting in incredibly fast load times and a great user experience.'
    },
    {
        type: 'image',
        src: 'https://placehold.co/1200x675.png',
        alt: 'Product Page UI',
        caption: 'The clean and fast product detail page.',
        aiHint: 'product page'
    },
    {
        type: 'code',
        lang: 'graphql',
        content: `
query GetProductBySlug($slug: String!) {
  product(filter: { slug: { eq: $slug } }) {
    id
    name
    description
    price
    images {
      url
      alt
    }
  }
}
`
    },
    {
        type: 'paragraph',
        content: 'We integrated with a headless CMS for product management and Stripe for payment processing. Using GraphQL to fetch data allowed us to request only the exact data needed for each page, further optimizing performance.'
    }
];
