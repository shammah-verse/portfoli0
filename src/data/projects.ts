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
      'AfyaNest connects patients with trusted, verified medical specialists, making it easy to find the right doctor, book appointments, and access quality healthcare with confidence.',
    image: '/assets/afyanest.png',
    technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://afyanest.vercel.app',
    featured: true,
  },
  {
    id: 'event-solutions',
    title: 'Event Solutions',
    description:
      'Event Solutions connects clients, event planners, and trusted vendors on a single platform. From private celebrations to large-scale events, it streamlines vendor discovery, bookings, collaboration, and event management.',
    image: '/assets/events_solutions.png',
    technologies: ['React', 'Tailwind CSS', 'Spring Boot'],
    liveUrl: 'https://events-thika.vercel.app',
    featured: true,
  },
  {
    id: 'gofoods',
    title: 'GoFoods',
    description:
      'GoFoods is a full-stack food discovery platform built with React and Spring Boot, featuring JWT authentication, geospatial search, secure APIs, and a responsive user experience for browsing and ordering artisan food products.',
    image: '/assets/gofoods.png',
    technologies: ['React', 'Spring Boot', 'Tailwind CSS'],
    liveUrl: 'https://gofoods-eight.vercel.app',
    featured: false,
  },
  {
    id: 'printopia',
    title: 'Printopia',
    description:
      'Printopia is an online marketplace where collectors discover original artwork while artists showcase their portfolios, accept commissions, and grow their creative businesses.',
    image: '/assets/printopia.png',
    technologies: ['React', 'Vite'],
    liveUrl: 'https://printopia-mu.vercel.app',
    featured: false,
  },
  {
    id: 'medion-hardware',
    title: 'Medion Hardware',
    description:
      'A multi-vendor marketplace that enables hardware stores and local service providers to sell products, manage inventory, receive online payments, and reach customers through a modern e-commerce platform powered by Spring Boot and React.',
    image: '/assets/medion-hardware.png',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Spring Boot',
      'PostgreSQL',
    ],
    liveUrl: 'https://medion-hardware.vercel.app',
    featured: true,
  },
  {
    id: 'medion-ai',
    title: 'Medion AI Engineering Framework',
    description:
      'An installable desktop AI engineering framework that orchestrates autonomous coding agents through structured reasoning, project-scoped knowledge, approval workflows, and secure execution environments for software development.',
    image: '/assets/medion-ai.png',
    technologies: [
      'Electron',
      'React',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'Claude Agent SDK',
    ],
    liveUrl: 'https://github.com/Not-A-Phony/m3dion',
    githubUrl: 'https://github.com/Not-A-Phony/m3dion',
    featured: true,
  },
];
