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
      'AfyaNest lets patients instantly connect with top-tier, verified medical specialists thus helping them quickly secure specialized care and streamline their healthcare journey.',
    image: '/assets/afyanest.png',
    technologies: ['React', 'Framer-Motion', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://afyanest.vercel.app',
    featured: true,
  },
  {
    id: 'Startup Scanner',
    title: 'Events Solutions',
    description:
      'Events Solutions lets event organizers seamlessly discover, book, and collaborate with premium vendors thus helping them efficiently manage event logistics from concept to execution.',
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
      'Tinkerbags lets luxury retail brands deploy conversion-optimized storefronts thus helping them offer guided selling and personalized recommendations for high-end goods.',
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
      'Printopia lets discerning collectors seamlessly purchase artwork from visionary artists thus helping creators monetize their work through a bespoke commissions portal and a luxurious shopping experience.',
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
