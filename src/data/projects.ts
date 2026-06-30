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
      "AfyaNest connects patients with trusted, verified medical specialists, making it easier to access quality healthcare when it matters most. Whether you're looking for a consultation, a second opinion, or specialized treatment, the platform simplifies the process of finding the right doctor, booking appointments, and receiving care with confidence.",
    image: '/assets/afyanest.png',
    technologies: ['React', 'Framer-Motion', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://afyanest.vercel.app',
    featured: true,
  },
  {
    id: 'Startup Scanner',
    title: 'Events Solutions',
    description:
      "Event Solutions bridges the gap between clients, event planners, and trusted vendors by bringing everyone together on one platform. From intimate gatherings to large-scale celebrations, it streamlines planning, vendor discovery, bookings, and collaboration, ensuring every event is organized efficiently and delivered exactly as envisioned.",
    image: '/assets/events_solutions.png',
    technologies: ['React', 'Tailwind CSS', 'Springboot'],
    liveUrl: 'http://events-thika.vercel.app/',
    githubUrl: 'https://github.com/example/saas-dashboard',
    featured: true,
  },
  {
    id: 'gofoods',
    title: 'GoFoods',
    description:
      'GoFoods is a full-stack food discovery platform built to deliver a seamless experience for exploring, ordering, and managing artisan food products. The application combines a responsive React frontend with a secure, scalable Spring Boot backend, featuring JWT authentication, geospatial search, and cloud-native deployment. Designed with modern software engineering principles, GoFoods emphasizes performance, reliability, and an intuitive user experience across every interaction.',
    image: '/assets/gofoods.png',
    technologies: ['React', 'Spring Boot', 'Tailwind CSS'],
    liveUrl: 'https://gofoods-eight.vercel.app/',
    featured: false,
  },
  {
    id: 'printopia',
    title: 'Printopia',
    description:
      "Printopia is a curated marketplace where art enthusiasts can discover and purchase original works from talented artists while supporting independent creativity. The platform also empowers creators with a dedicated commissions portal, enabling them to showcase their portfolios, accept custom requests, and build a sustainable business around their craft.",
    image: '/assets/printopia.png',
    technologies: ['React', 'Vite'],
    liveUrl: 'https://printopia-mu.vercel.app/',
    featured: false,
  },
  {
    id: 'Tinkerbags-2',
    title: 'E-Commerce Experience Platform',
    description:
      'Tinkerbags lets luxury retail brands deploy conversion-optimized storefronts thus helping them offer guided selling and personalized recommendations for high-end goods.',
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
      'BiteFlow lets users instantly discover restaurants and place food orders thus helping them track deliveries in real time through a fast, clean, and user-friendly interface.',
    image:
      'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Html', 'CSS', 'Javascript'],
    liveUrl: 'https://food-order-three-delta.vercel.app/',
    githubUrl: 'https://github.com/example/mobile-health',
    featured: false,
  },
];
