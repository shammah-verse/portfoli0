import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { PortfolioSection } from '../components/sections/PortfolioSection'
import { ContactSection } from '../components/sections/ContactSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'

export const Home = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
