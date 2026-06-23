import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SEO } from '../../components/seo/SEO'
import { Breadcrumbs } from '../components/Breadcrumbs'
import type { BlogSection } from '../components/Breadcrumbs'
import { TechNews } from './TechNews'
import { TechMilestones } from './TechMilestones'
import { MyEngineeringBlogs } from './MyEngineeringBlogs'

export const BlogHub = () => {
  const [currentSection, setCurrentSection] = useState<BlogSection>('news')

  return (
    <div className="bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24 overflow-hidden">
      <SEO 
        title="Tech Hub | News, Milestones & Engineering | Shammah Mathu" 
        description="Explore the latest global tech news, monumental technology milestones, and deep-dive app engineering blog posts." 
        url="https://amosverse-portfolio.vercel.app/tech-hub" 
      />
      
      {/* Abstract Background Elements */}
      <div className="absolute top-40 -left-20 w-72 h-72 bg-[#0F9E99]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-96 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-default relative z-10">
        <div className="mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#0F9E99] block mb-4">
            Tech Hub
          </span>
          <h1 className="text-4xl font-heading text-primary dark:text-white sm:text-5xl md:text-6xl leading-tight mb-8">
            Insights & Engineering
          </h1>
          
          <Breadcrumbs 
            currentSection={currentSection} 
            onSectionChange={setCurrentSection} 
          />
        </div>

        <div className="min-h-[50vh]">
          <AnimatePresence mode="wait">
            {currentSection === 'news' && <TechNews />}
            {currentSection === 'milestones' && <TechMilestones />}
            {currentSection === 'engineering' && <MyEngineeringBlogs />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
