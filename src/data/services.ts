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
        id: 'events-solutions',
        name: 'Events Solutions',
        date: 'October 2025',
        screenshot: '/assets/events_solutions.png',
        techStack: ['React', 'Tailwind CSS', 'Spring Boot'],
        problemEncountered: 'Coordinating complex event schedules and vendor availabilities in real-time caused frequent double-booking issues for event planners.',
        solution: 'Implemented a robust real-time synchronization engine using WebSockets and a conflict-resolution algorithm in Spring Boot to ensure seamless vendor bookings.'
      },
      {
        id: 'medion-hardware',
        name: 'Medion Hardware',
        date: 'March 2026',
        screenshot: '/assets/medion-hardware.png',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL'],
        problemEncountered: 'Processing multi-vendor checkout sessions seamlessly without stalling during high traffic periods was challenging.',
        solution: 'Optimized the payment gateway integrations and offloaded inventory locks to a highly concurrent distributed cache, ensuring smooth and instant checkouts.'
      }
    ]
  },
  {
    id: 'mobile-solutions',
    title: 'Mobile Solutions',
    iconName: 'Smartphone',
    shortDescription: 'Progressive web apps and native-like experiences across all devices.',
    detailedDescription: 'We build cross-platform mobile solutions that do not compromise on performance or user experience. Utilizing frameworks like React Native, we deliver applications that feel completely native to iOS and Android, allowing startups and enterprises to reach their audience on the devices they use most. We focus on offline-first architectures, seamless animations, and optimized battery usage.',
    apps: []
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    iconName: 'Palette',
    shortDescription: 'Beautiful, intuitive interfaces designed with user-centered principles.',
    detailedDescription: 'Our design philosophy is deeply rooted in empathy and usability. We don\'t just make things look pretty; we design workflows that make sense. From wireframing and interactive prototyping to defining extensive design systems and micro-interactions, we ensure every pixel serves a purpose in guiding the user towards their goals.',
    apps: []
  }
]
