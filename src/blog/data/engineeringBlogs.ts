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
  content: string
}

export const engineeringBlogsData: EngineeringBlog[] = [
  {
    id: 'eb-1',
    title: 'Building a Real-Time Application with Spring Boot and WebSockets',
    publishDate: '2026-01-10',
    readingTime: '5 min read',
    summary: 'A look into how I built a real-time communication feature using Spring Boot, WebSockets, and STOMP messaging.',
    url: '/blog/engineering/eb-1',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'WebSockets'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    content: `
# Building a Real-Time Application with Spring Boot

Adding real-time capabilities to web applications can drastically improve user experience. Recently, I implemented a real-time messaging feature using Spring Boot and WebSockets.

## The Approach

Instead of handling raw WebSockets, I decided to use **STOMP (Simple Text Oriented Messaging Protocol)** over WebSockets. STOMP provides a structured way to handle messaging, making it much easier to define endpoints and route messages.

I configured a message broker in Spring Boot:
- Clients connect to a specific endpoint (e.g., \`/ws\`).
- They subscribe to a topic (e.g., \`/topic/updates\`).
- The server pushes messages to that topic, and all subscribed clients receive them instantly.

## The Outcome

The implementation worked perfectly for my use case, allowing seamless two-way communication between the client and the server. It was a great learning experience in handling real-time data flow in a Spring Boot environment.
    `
  },
  {
    id: 'eb-2',
    title: 'My Journey Transitioning to Microservices',
    publishDate: '2026-03-22',
    readingTime: '6 min read',
    summary: 'Reflections on my ongoing journey learning to break down monolithic applications into microservices with Spring Cloud.',
    url: '/blog/engineering/eb-2',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'Microservices'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop',
    content: `
# My Journey Transitioning to Microservices

As a backend developer with about 2 years of experience, I've spent most of my time working with monolithic architectures. Recently, I took the leap into learning and implementing microservices.

## Taking the First Steps

I started by taking a basic Spring Boot application and splitting out a distinct feature into its own service. To make them communicate, I began experimenting with the **Spring Cloud** ecosystem.

- I set up an **API Gateway** to route requests to the correct underlying service.
- I used **Eureka** for service discovery, allowing services to find each other dynamically.

## Learning Curve

Transitioning to microservices introduces new challenges, especially around data consistency and network communication. I am still learning how to best handle distributed transactions and service failures, but the hands-on experience has been invaluable.

## Conclusion

I am still actively learning the ropes of microservices architecture. It’s a complex but exciting field, and I look forward to continuing to build more resilient and scalable systems as I grow.
    `
  },
  {
    id: 'eb-3',
    title: 'Optimizing React Performance with Concurrent Rendering',
    publishDate: '2026-05-05',
    readingTime: '7 min read',
    summary: "A comprehensive guide on leveraging React 18's concurrent features to build fluid and highly responsive user interfaces without compromising architecture.",
    url: '/blog/engineering/eb-3',
    author: 'Shammah Mathu',
    tags: ['React', 'Frontend', 'Performance'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    content: `
# Optimizing React Performance with Concurrent Rendering

Modern web applications demand absolute fluidity. Users expect 60 FPS transitions, immediate feedback on inputs, and zero UI freezing—even while fetching heavy data. In this post, we'll explore how to harness React 18's concurrent features to make this a reality.

## The Problem: Blocking Renders

Prior to React 18, rendering was an uninterruptible, synchronous process. If a heavy component started rendering, the main thread was blocked until it finished.

## Enter Concurrent Features

With features like \`useTransition\` and \`useDeferredValue\`, React can now pause, resume, or even abandon renders.

\`\`\`mermaid
graph TD;
    A[User Input Event] --> B{Urgent Update?};
    B -- Yes --> C[Render immediately on Main Thread];
    B -- No --> D[Render in Background via useTransition];
    C --> E[Commit Phase];
    D --> E;
\`\`\`

## Practical Implementation: useTransition

Let's look at a search filtering component. We want the input field to remain responsive while the heavy list filtering happens in the background.

\`\`\`tsx
import { useState, useTransition } from 'react';

function ProductSearch() {
  const [isPending, startTransition] = useTransition();
  const [searchQuery, setSearchQuery] = useState('');
  
  function handleChange(e) {
    // Urgent update: Update input value immediately
    setSearchQuery(e.target.value);
    
    // Non-urgent update: Filter the massive list in the background
    startTransition(() => {
      filterHeavyList(e.target.value);
    });
  }

  return (
    <div>
      <input type="text" onChange={handleChange} value={searchQuery} />
      {isPending ? <Spinner /> : <ProductList query={searchQuery} />}
    </div>
  );
}
\`\`\`

## Conclusion

By strategically separating urgent user interactions from heavy, non-urgent data processing, we can build React applications that feel exceptionally smooth. Embracing concurrent rendering is the key to creating premium, un-janky user experiences.
    `
  }
]
