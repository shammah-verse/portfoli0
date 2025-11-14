import { Element } from 'react-scroll'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { PortfolioSection } from './components/sections/PortfolioSection'
import { ContactSection } from './components/sections/ContactSection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'

const App = () => {
  return (
    <div className="relative min-h-screen bg-background text-primary transition-colors duration-500 dark:bg-slate-950 dark:text-white overflow-x-hidden">
      <Navbar />
      <main className="relative w-full overflow-x-hidden">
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
      </main>
      <Footer />
    </div>
  )
}

export default App
