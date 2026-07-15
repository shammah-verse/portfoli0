export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
  image?: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'afyanest-testimonial',
    quote:
      'He helped us redefine our patient care. His strategic insight and meticulous execution on the telemedicine platform increased our clinic onboarding by 42% within the first quarter.',
    name: 'Dr. Sarah Wanjiku',
    role: 'Clinic Director',
    company: 'AfyaNest',
    image: 'https://ui-avatars.com/api/?name=Sarah+Wanjiku&background=0F9E99&color=fff'
  },
  {
    id: 'events-solutions-testimonial',
    quote:
      'His collaborative approach and polished craftsmanship transformed our vendor booking system into a seamless customer experience. We now onboard event planners in half the time.',
    name: 'James Kamau',
    role: 'Events Solutions Manager',
    company: 'Event Solutions',
    image: 'https://ui-avatars.com/api/?name=James+Kamau&background=0F9E99&color=fff'
  },
  {
    id: 'gofoods-testimonial',
    quote:
      'From initial concept to launch, his delivery of our logistics platform was a world-class experience. The geospatial routing and real-time tracking align perfectly with our operational needs.',
    name: 'David Ochieng',
    role: 'Operations Lead',
    company: 'GoFoods',
    image: 'https://ui-avatars.com/api/?name=David+Ochieng&background=0F9E99&color=fff'
  },
  {
    id: 'medion-hardware-testimonial',
    quote:
      'His attention to detail and responsiveness made him a true extension of our team. The new multivendor marketplace delights our hardware store owners and drives measurable growth.',
    name: 'Grace Njoroge',
    role: 'Vendor Relations',
    company: 'Medion Stores',
    image: 'https://ui-avatars.com/api/?name=Grace+Njoroge&background=0F9E99&color=fff'
  },
]

