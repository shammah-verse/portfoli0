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
      'Shammah helped us redefine our patient care. His strategic insight and meticulous execution on the telemedicine platform increased our clinic onboarding by 42% within the first quarter.',
    name: 'Dr. Sarah Wanjiku',
    role: 'Clinic Director',
    company: 'AfyaNest',
  },
  {
    id: 'events-solutions-testimonial',
    quote:
      'Their collaborative approach and polished craftsmanship transformed our vendor booking system into a seamless customer experience. We now onboard event planners in half the time.',
    name: 'James Kamau',
    role: 'Events Solutions Manager',
    company: 'Event Solutions',
  },
  {
    id: 'gofoods-testimonial',
    quote:
      'From initial concept to launch, the delivery of our logistics platform was a world-class experience. The geospatial routing and real-time tracking align perfectly with our operational needs.',
    name: 'David Ochieng',
    role: 'Operations Lead',
    company: 'GoFoods',
  },
  {
    id: 'medion-hardware-testimonial',
    quote:
      'His attention to detail and responsiveness made him a true extension of our team. The new multivendor marketplace delights our hardware store owners and drives measurable growth.',
    name: 'Grace Njoroge',
    role: 'Vendor Relations',
    company: 'Medion Hardware',
  },
]

