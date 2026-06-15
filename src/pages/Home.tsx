import { Element } from 'react-scroll'
import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { PortfolioSection } from '../components/sections/PortfolioSection'
import { ContactSection } from '../components/sections/ContactSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'

export const Home = () => {
  return (
    <>
      <Element name="home">
        <HeroSection />
      </Element>
      <Element name="about">
        <AboutSection />
      </Element>
      <Element name="services">
        <ServicesSection />
      </Element>
      <Element name="portfolio">
        <PortfolioSection />
      </Element>
      <Element name="testimonials">
        <TestimonialsSection />
      </Element>
      <Element name="contact">
        <ContactSection />
      </Element>
    </>
  )
}
