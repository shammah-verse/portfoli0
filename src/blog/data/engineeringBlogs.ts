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
    title: 'Building High-Performance Real-Time Systems with Spring Boot and WebSockets',
    publishDate: '2026-01-10',
    readingTime: '8 min read',
    summary: 'A deep dive into how I optimized a Spring Boot WebSocket server to handle massive concurrent connections for a fintech dashboard using Redis Pub/Sub.',
    url: '/blog/engineering/eb-1',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'WebSockets', 'System Design'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    content: `
# Building High-Performance Real-Time Systems

When building a real-time trading dashboard for a fintech client, the primary challenge wasn't rendering the data—it was delivering it to thousands of concurrent clients with sub-50ms latency.

## The Bottleneck

Our initial architecture used a basic Spring Boot application managing WebSocket connections locally. As we scaled past a few thousand connections, memory overhead and garbage collection pauses began to stutter the event delivery. Broadcasting large JSON payloads sequentially blocked the worker threads.

## The Solution: Redis Pub/Sub & Horizontal Scaling

To resolve this, we implemented a horizontally scaled architecture powered by Spring WebFlux and Redis:

1. **Load Balancer**: AWS ALB with sticky sessions enabled to route traffic.
2. **WebSocket Fleet**: An autoscaling group of lightweight Spring Boot instances utilizing Project Reactor for non-blocking I/O.
3. **Redis Pub/Sub**: A centralized Redis cluster. The core pricing engine publishes market ticks to Redis channels (e.g., \`PRICE_BTC_USD\`).
4. **Subscription Management**: Each Spring Boot worker subscribes to the Redis channels dynamically only when at least one connected client requests that data.

## Results

By offloading the broadcast fan-out to Redis and distributing connections across a fleet of stateless instances, we successfully handled 120,000 concurrent connections. CPU utilization per instance dropped by 60%, and p99 latency stabilized at just 12ms.
    `
  },
  {
    id: 'eb-2',
    title: 'Transitioning from Monolith to Microservices with Spring Boot',
    publishDate: '2026-03-22',
    readingTime: '12 min read',
    summary: 'The challenges and architectural decisions involved in breaking down a tightly-coupled Java monolith into domain-driven microservices using Spring Cloud.',
    url: '/blog/engineering/eb-2',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'Architecture'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop',
    content: `
# Transitioning from Monolith to Microservices

Breaking apart a tightly-coupled Spring Boot monolith is like untangling a massive bowl of spaghetti. Everything is connected, and pulling one string risks breaking the whole system. Over my past 2 years of building backend systems, this transition was one of the most rewarding challenges. Here is how we tackled it.

## Identifying Bounded Contexts

Using Domain-Driven Design (DDD), we mapped out the application domains. We discovered three primary contexts:
- User Identity & Auth
- Core Business Logic (Transactions)
- Notifications & Reporting

## The Strangler Fig Pattern

Instead of a complete rewrite, we used the Strangler Fig pattern. We spun up a new Spring Boot microservice specifically for **Notifications**. We routed all notification requests from the API Gateway directly to the new service. 

We used **Spring Cloud Gateway** for routing and **Eureka** for service discovery. 

## Data Consistency Challenges

The hardest part was data. The monolith relied on massive SQL JOINs across domains. We implemented the **Saga Pattern** using RabbitMQ to handle distributed transactions and eventual consistency between the Transaction service and the Notification service.

## Conclusion

The transition took several months, but the result was a dramatic reduction in deployment times and the ability for the team to scale independently.
    `
  },
  {
    id: 'eb-3',
    title: 'Optimizing React Performance with Concurrent Rendering',
    publishDate: '2026-05-05',
    readingTime: '7 min read',
    summary: 'A comprehensive guide on leveraging React 18\\'s concurrent features to build fluid and highly responsive user interfaces without compromising architecture.',
    url: '/blog/engineering/eb-3',
    author: 'Shammah Mathu',
    tags: ['React', 'Frontend', 'Performance'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    content: \`
# Optimizing React Performance with Concurrent Rendering

Modern web applications demand absolute fluidity. Users expect 60 FPS transitions, immediate feedback on inputs, and zero UI freezing—even while fetching heavy data. In this post, we'll explore how to harness React 18's concurrent features to make this a reality.

## The Problem: Blocking Renders

Prior to React 18, rendering was an uninterruptible, synchronous process. If a heavy component started rendering, the main thread was blocked until it finished.

## Enter Concurrent Features

With features like \\\`useTransition\\\` and \\\`useDeferredValue\\\`, React can now pause, resume, or even abandon renders.

\\\`\\\`\\\`mermaid
graph TD;
    A[User Input Event] --> B{Urgent Update?};
    B -- Yes --> C[Render immediately on Main Thread];
    B -- No --> D[Render in Background via useTransition];
    C --> E[Commit Phase];
    D --> E;
\\\`\\\`\\\`

## Practical Implementation: useTransition

Let's look at a search filtering component. We want the input field to remain responsive while the heavy list filtering happens in the background.

\\\`\\\`\\\`tsx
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
\\\`\\\`\\\`

## Conclusion

By strategically separating urgent user interactions from heavy, non-urgent data processing, we can build React applications that feel exceptionally smooth. Embracing concurrent rendering is the key to creating premium, un-janky user experiences.
    \`
  }
]
