export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Experience Platform',
    description:
      'A conversion-optimized storefront for a luxury retail brand featuring guided selling, personalized recommendations, and high-performance architecture.',
    image:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe API'],
    liveUrl: 'https://example.com/ecommerce',
    githubUrl: 'https://github.com/example/ecommerce',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Premium Creative Portfolio',
    description:
      'An immersive portfolio experience with editorial styling, immersive transitions, and a content-driven CMS integration.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Next.js', 'Framer Motion', 'Sanity'],
    liveUrl: 'https://example.com/portfolio',
    githubUrl: 'https://github.com/example/portfolio',
    featured: false,
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Intelligence Dashboard',
    description:
      'Enterprise-grade analytics platform featuring real-time data visualisation, adaptive theming, and robust access control.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Recharts', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://example.com/saas-dashboard',
    githubUrl: 'https://github.com/example/saas-dashboard',
    featured: false,
  },
  {
    id: 'mobile-app',
    title: 'Mobile Health Companion',
    description:
      'Progressive web application that delivers personalised wellness programs with native-feel interactions and offline support.',
    image:
      'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Workbox', 'Styled Components'],
    liveUrl: 'https://example.com/mobile-health',
    githubUrl: 'https://github.com/example/mobile-health',
    featured: false,
  },
  {
    id: 'booking-system',
    title: 'Luxury Travel Booking System',
    description:
      'High-touch booking experience with dynamic pricing, itinerary management, and interactive storytelling components.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'GraphQL', 'Apollo Client'],
    liveUrl: 'https://example.com/booking-system',
    githubUrl: 'https://github.com/example/booking-system',
    featured: false,
  },
  {
    id: 'analytics-platform',
    title: 'Advanced Analytics Platform',
    description:
      'Scalable analytics environment with predictive insights, guided exploration, and modular data visualisation.',
    image:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Framer Motion', 'D3.js'],
    liveUrl: 'https://example.com/analytics-platform',
    githubUrl: 'https://github.com/example/analytics-platform',
    featured: true,
  },
]

