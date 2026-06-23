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
    title: 'Scaling WebSockets for Real-Time Financial Data',
    publishDate: '2026-01-10',
    readingTime: '8 min read',
    summary: 'A deep dive into how I optimized a Node.js WebSocket server to handle 100k+ concurrent connections for a fintech dashboard using Redis Pub/Sub.',
    url: '/blog/engineering/eb-1',
    author: 'Shammah Mathu',
    tags: ['Node.js', 'WebSockets', 'System Design'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    content: `
# Scaling WebSockets for Real-Time Financial Data

When building the real-time trading dashboard for our fintech client, the primary challenge wasn't rendering the data—it was delivering it to 100,000+ concurrent clients with sub-50ms latency.

## The Bottleneck

Our initial architecture used a single monolithic Node.js process managing all WebSocket connections via Socket.io. As we hit 10k connections, the event loop began to stutter. Node.js is single-threaded, and broadcasting large JSON payloads to an array of 10,000 socket instances sequentially blocked the thread.

## The Solution: Redis Pub/Sub & Horizontal Scaling

To resolve this, we implemented a horizontally scaled architecture:
1. **Load Balancer**: AWS ALB with sticky sessions enabled to route traffic.
2. **WebSocket Fleet**: An autoscaling group of lightweight Node.js instances (using \`ws\` instead of Socket.io for lower overhead).
3. **Redis Pub/Sub**: A centralized Redis cluster. The core pricing engine publishes ticks to Redis channels (e.g., \`PRICE_BTC_USD\`).
4. **Subscription Management**: Each Node.js worker subscribes to the Redis channels only when at least one connected client requests that data.

## Results

By offloading the broadcast fan-out to Redis and distributing connections across a fleet of 15 instances, we successfully simulated and then handled 120,000 concurrent connections. CPU utilization per instance dropped from 95% to 40%, and p99 latency stabilized at 12ms.
    `
  },
  {
    id: 'eb-2',
    title: 'Transitioning from Monolith to Microservices with Spring Boot',
    publishDate: '2026-03-22',
    readingTime: '12 min read',
    summary: 'The challenges and architectural decisions involved in breaking down a legacy Java monolith into domain-driven microservices using Spring Cloud.',
    url: '/blog/engineering/eb-2',
    author: 'Shammah Mathu',
    tags: ['Java', 'Spring Boot', 'Architecture'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop',
    content: `
# Transitioning from Monolith to Microservices

Breaking apart a 5-year-old Spring Boot monolith is like untangling a massive bowl of spaghetti. Everything is connected, and pulling one string risks breaking the whole system. Here is how we tackled it.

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

The transition took 8 months, but the result was a 40% reduction in deployment times and the ability for the team to scale independently.
    `
  },
  {
    id: 'eb-3',
    title: 'Advanced React Patterns: Compound Components',
    publishDate: '2026-05-05',
    readingTime: '6 min read',
    summary: 'Exploring how compound components can drastically improve the flexibility and reusability of your UI component libraries.',
    url: '/blog/engineering/eb-3',
    author: 'Shammah Mathu',
    tags: ['React', 'Frontend', 'Design Patterns'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    content: `
# Advanced React Patterns: Compound Components

If you have ever built a complex UI component like a Select dropdown, Tabs, or an Accordion, you know the pain of passing dozens of props to a single component. 

\`\`\`jsx
<Accordion 
  items={items} 
  onToggle={handleToggle} 
  customIcon={<Icon />} 
  expandMultiple={true} 
/>
\`\`\`

This pattern doesn't scale. Enter **Compound Components**.

## What are Compound Components?

Compound components are a pattern where multiple components work together to form a cohesive UI, sharing implicit state behind the scenes. Think of \`<select>\` and \`<option>\` in HTML.

## Implementation with Context

Using React Context, we can build an \`Accordion\` that is flexible:

\`\`\`jsx
const AccordionContext = createContext();

export const Accordion = ({ children }) => {
  const [activeItem, setActiveItem] = useState(null);
  return (
    <AccordionContext.Provider value={{ activeItem, setActiveItem }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = ({ value, children }) => {
  // Use context here...
}
\`\`\`

## The Result

Now developers can use your component like this:

\`\`\`jsx
<Accordion>
  <Accordion.Item value="item-1">
    <Accordion.Header>Title 1</Accordion.Header>
    <Accordion.Panel>Content 1</Accordion.Panel>
  </Accordion.Item>
</Accordion>
\`\`\`

It’s declarative, highly customizable, and completely eliminates "prop drilling"!
    `
  }
]
