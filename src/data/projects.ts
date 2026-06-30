export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'afyanest',
    title: 'AfyaNest',
    description:
      "Finding specialized care shouldn't be a hassle. AfyaNest is a premium healthcare matchmaking platform connecting patients with top-tier, verified medical specialists. The platform streamlines the entire process—featuring role-based dashboards, secure document verification, direct patient-specialist messaging, and a tiered freemium job board model for healthcare professionals",
    image: '/assets/afyanest.png',
    technologies: ['React', 'Framer-Motion', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://afyanest.vercel.app',
    featured: true,
  },
  {
    id: 'Startup Scanner',
    title: 'Events Solutions',
    description:
      "Planning an event shouldn't be overwhelming. Events Solutions is a comprehensive full-stack marketplace that bridges the gap between event organizers and premium vendors. The platform seamlessly handles the entire event lifecycle—offering intuitive vendor discovery, real-time availability tracking, secure booking and payment gateways, and a collaborative dashboard to manage logistics from concept to execution.",
    image: '/assets/events_solutions.png',
    technologies: ['React', 'Tailwind CSS', 'Springboot'],
    liveUrl: 'http://events-thika.vercel.app/',
    githubUrl: 'https://github.com/example/saas-dashboard',
    featured: true,
  },
  {
    id: 'Tinkerbags',
    title: 'E-Commerce Experience Platform',
    description:
      'A conversion-optimized storefront for a luxury retail brand featuring guided selling, personalized recommendations, and high-end goods.',
    image:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Html', 'BootstrapCSS', 'Mpesa API'],
    liveUrl: 'https://tinkerbags.vercel.app',
    githubUrl: 'https://github.com/example/ecommerce',
    featured: false,
  },
  {
    id: 'printopia',
    title: 'Printopia',
    description:
      'A fine art e-commerce platform bridging the gap between visionary artists and discerning collectors. Built with React and Vite, Printopia strips away generic retail templates in favor of a luxurious dark-mode UI, glassmorphism aesthetics, and fluid micro-animations. Features include a bespoke commissions portal, global state management for seamless checkout, and a secure admin dashboard with live sales visualizations.',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Vite'],
    liveUrl: 'https://printopia-mu.vercel.app/',
    featured: false,
  },
  {
    id: 'Tinkerbags-2',
    title: 'E-Commerce Experience Platform',
    description:
      'A conversion-optimized storefront for a luxury retail brand featuring guided selling, personalized recommendations, and high-end goods.',
    image:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Html', 'BootstrapCSS', 'Mpesa API'],
    liveUrl: 'https://tinkerbags.vercel.app',
    githubUrl: 'https://github.com/example/ecommerce',
    featured: true,
  },
  {
    id: 'Startup Scanner-2',
    title: 'Idestrim',
    description:
      'Idestream lets founders instantly check whether their startup idea already exists thus helping founders quickly validate originality and positioning before building.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Tailwind CSS', 'Springboot'],
    liveUrl: 'https://idestim.vercel.app',
    githubUrl: 'https://github.com/example/saas-dashboard',
    featured: false,
  },
  {
    id: 'Foodmart-2',
    title: 'Urban Bite',
    description:
      'BiteFlow is a modern food ordering app that lets users discover restaurants, place orders, and track deliveries in real time, all through a fast, clean, and user-friendly interface.',
    image:
      'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Html', 'CSS', 'Javascript'],
    liveUrl: 'https://food-order-three-delta.vercel.app/',
    githubUrl: 'https://github.com/example/mobile-health',
    featured: false,
  },
];
