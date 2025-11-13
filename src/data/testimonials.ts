export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'aurora',
    quote:
      'The Premium Studio team helped us redefine our digital presence. Their strategic insight and meticulous execution increased our conversions by 42% within the first quarter.',
    name: 'Amelia Hart',
    role: 'Chief Marketing Officer',
    company: 'Aurora Labs',
  },
  {
    id: 'veridian',
    quote:
      'Their collaborative approach and polished craftsmanship transformed our SaaS dashboard into a premium customer experience. We now onboard enterprise clients in half the time.',
    name: 'Luca Moretti',
    role: 'Head of Product',
    company: 'Veridian Systems',
  },
  {
    id: 'stellar',
    quote:
      'From initial concept to launch, the team delivered a world-class experience. The animations, performance, and storytelling align perfectly with our brand vision.',
    name: 'Priya Desai',
    role: 'Founder',
    company: 'Stellar Creative',
  },
  {
    id: 'northwave',
    quote:
      'Their attention to detail and responsiveness made them a true extension of our team. The new platform delights users and drives measurable growth.',
    name: 'Marcus Nguyen',
    role: 'Digital Director',
    company: 'Northwave Ventures',
  },
]

