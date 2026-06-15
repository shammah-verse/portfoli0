import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { PortfolioSection } from '../components/sections/PortfolioSection'
import { ContactSection } from '../components/sections/ContactSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { SEO } from '../components/seo/SEO'

export const Home = () => {
  return (
    <>
      <SEO 
        title="Mathu | Senior Full-Stack Developer & Cloud Architect" 
        description="Expert full-stack developer specializing in scalable web applications, React, modern system design, and comprehensive cloud architectures." 
        url="https://amosverse-portfolio.vercel.app/" 
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
