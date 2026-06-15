export interface StandaloneApp {
  id: string
  name: string
  date: string
  screenshot: string
  techStack: string[]
  problemEncountered: string
  solution: string
}

export interface ServiceDetail {
  id: string
  title: string
  iconName: string
  shortDescription: string
  detailedDescription: string
  apps: StandaloneApp[]
}

export const servicesData: ServiceDetail[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    iconName: 'Code',
    shortDescription: 'Custom, responsive websites built with modern frameworks and best practices.',
    detailedDescription: 'Our web development service focuses on creating highly scalable, robust, and performant web applications. We utilize modern component-driven architectures to ensure your digital product is future-proof and easily maintainable. From high-conversion landing pages to complex web-based enterprise software, our development lifecycle encompasses strict code reviews, automated testing, and CI/CD integrations.',
    apps: [
      {
        id: 'fintech-dashboard',
        name: 'FinDash Analytics Portal',
        date: 'October 2025',
        screenshot: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Recharts'],
        problemEncountered: 'Handling millions of data points on the client side caused severe render blocking and frame rate drops during data visualization filtering.',
        solution: 'Implemented Web Workers to offload data processing from the main thread and utilized virtualized lists for rendering large datasets, resulting in a smooth 60fps experience.'
      },
      {
        id: 'ecommerce-store',
        name: 'Lumina Storefront',
        date: 'March 2026',
        screenshot: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
        techStack: ['Next.js', 'Stripe API', 'Prisma', 'PostgreSQL'],
        problemEncountered: 'The initial SSR implementation led to slow TTFB (Time to First Byte) during high-traffic sales events.',
        solution: 'Transitioned heavily to Incremental Static Regeneration (ISR) and aggressively cached non-user-specific data using Redis, dropping load times by 400ms.'
      }
    ]
  },
  {
    id: 'mobile-solutions',
    title: 'Mobile Solutions',
    iconName: 'Smartphone',
    shortDescription: 'Progressive web apps and native-like experiences across all devices.',
    detailedDescription: 'We build cross-platform mobile solutions that do not compromise on performance or user experience. Utilizing frameworks like React Native, we deliver applications that feel completely native to iOS and Android, allowing startups and enterprises to reach their audience on the devices they use most. We focus on offline-first architectures, seamless animations, and optimized battery usage.',
    apps: [
      {
        id: 'health-tracker',
        name: 'Pulse Health App',
        date: 'January 2026',
        screenshot: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=80',
        techStack: ['React Native', 'Expo', 'Zustand', 'Firebase'],
        problemEncountered: 'Syncing offline health metrics with the cloud server reliably without draining the device battery or causing merge conflicts.',
        solution: 'Integrated a local SQLite database coupled with a background sync queue that utilizes exponential backoff and conflict-free replicated data types (CRDTs) to ensure data integrity.'
      }
    ]
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    iconName: 'Palette',
    shortDescription: 'Beautiful, intuitive interfaces designed with user-centered principles.',
    detailedDescription: 'Our design philosophy is deeply rooted in empathy and usability. We don\'t just make things look pretty; we design workflows that make sense. From wireframing and interactive prototyping to defining extensive design systems and micro-interactions, we ensure every pixel serves a purpose in guiding the user towards their goals.',
    apps: [
      {
        id: 'banking-ui',
        name: 'NeoBank Redesign',
        date: 'July 2025',
        screenshot: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1200&q=80',
        techStack: ['Figma', 'Framer', 'Adobe After Effects'],
        problemEncountered: 'The legacy banking app had an overwhelmingly cluttered interface that intimidated older demographics, leading to high support call volumes.',
        solution: 'Conducted extensive user testing to establish a progressive disclosure model. We hid advanced features behind contextual menus and introduced a conversational UI for complex transactions, cutting support tickets by 35%.'
      }
    ]
  }
]
