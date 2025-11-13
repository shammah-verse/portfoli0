import { Element } from 'react-scroll'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { PortfolioSection } from './components/sections/PortfolioSection'
import { ContactSection } from './components/sections/ContactSection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'

const App = () => {
  return (
    <div className="relative min-h-screen bg-background text-primary transition-colors duration-500 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <main className="relative">
        <Element name="home">
          <HeroSection />
        </Element>
        <Element name="about">
          <AboutSection />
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
