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
    id: 'Tinkerbags',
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
    id: 'Startup Scanner',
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
    id: 'Foodmart',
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
