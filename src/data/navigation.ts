export interface NavigationItem {
  label: string
  to: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/#portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Testimonials', to: '/#testimonials' },
  { label: 'Contact', to: '/#contact' },
]

