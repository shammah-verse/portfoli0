export interface EngineeringBlog {
  id: string
  title: string
  publishDate: string
  readingTime: string
  summary: string
  url: string
  author: string
  tags: string[]
  thumbnailUrl?: string
}

export const engineeringBlogsData: EngineeringBlog[] = [
  {
    id: 'eb-1',
    title: 'Scaling WebSockets for Real-Time Financial Data',
    publishDate: '2026-01-10',
    readingTime: '8 min read',
    summary: 'A deep dive into how I optimized a Node.js WebSocket server to handle 100k+ concurrent connections for a fintech dashboard using Redis Pub/Sub.',
    url: '/blog/scaling-websockets',
    author: 'Shammah Mathu',
    tags: ['Node.js', 'WebSockets', 'System Design'],
  },
  {
    id: 'eb-2',
    title: 'Transitioning from Monolith to Microservices with Spring Boot',
    publishDate: '2026-03-22',
    readingTime: '12 min read',
    summary: 'The challenges and architectural decisions involved in breaking down a legacy Java monolith into domain-driven microservices using Spring Cloud.',
    url: '/blog/spring-boot-microservices',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'Architecture'],
  },
  {
    id: 'eb-3',
    title: 'Advanced React Patterns: Compound Components',
    publishDate: '2026-05-05',
    readingTime: '6 min read',
    summary: 'Exploring how compound components can drastically improve the flexibility and reusability of your UI component libraries.',
    url: '/blog/react-compound-components',
    author: 'Shammah Mathu',
    tags: ['React', 'Frontend', 'Design Patterns'],
  }
]
