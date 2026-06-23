import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { caseStudies } from '../data/blog'
import { SEO } from '../components/seo/SEO'
import { ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '../blog/components/Breadcrumbs'
import type { BlogSection } from '../blog/components/Breadcrumbs'
import { TechNews } from '../blog/pages/TechNews'
import { TechMilestones } from '../blog/pages/TechMilestones'
import { MyEngineeringBlogs } from '../blog/pages/MyEngineeringBlogs'

export const Blog = () => {
  const [currentSection, setCurrentSection] = useState<BlogSection>('case-studies')

  return (
    <div className="bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24">
      <SEO 
        title="Technical Case Studies & Engineering Blog | Mathu" 
        description="Deep dives into complex technical challenges, engineering case studies, and advanced system architecture patterns." 
        url="https://amosverse-portfolio.vercel.app/blog" 
      />
      <div className="container-default">
        <div className="max-w-2xl mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#0F9E99] block mb-4">
            Insights & Engineering
          </span>
          <h1 className="text-4xl font-heading text-primary dark:text-white sm:text-5xl md:text-6xl leading-tight mb-8">
            Technical Blog & News.
          </h1>
          
          <Breadcrumbs 
            currentSection={currentSection} 
            onSectionChange={setCurrentSection} 
          />
        </div>

        <div className="min-h-[50vh]">
          <AnimatePresence mode="wait">
            {currentSection === 'case-studies' && (
              <motion.div
                key="case-studies"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-32"
              >
                {caseStudies.map((study, index) => (
                  <motion.article
                    key={study.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className={`flex flex-col gap-10 lg:items-center ${
                      index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                    }`}
                  >
                    <div className="w-full lg:w-3/5 group overflow-hidden rounded-3xl relative aspect-[4/3] sm:aspect-video shadow-2xl shadow-slate-900/10 dark:shadow-black/50">
                      <Link to={`/blog/${study.id}`}>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                        <img 
                          src={study.heroImage} 
                          alt={study.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    <div className="w-full lg:w-2/5 flex flex-col justify-center space-y-6">
                      <div className="flex items-center gap-4 text-sm font-medium text-secondary dark:text-white/50 tracking-wider uppercase">
                        <span>{study.dates}</span>
                      </div>
                      
                      <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-primary dark:text-white">
                        <Link to={`/blog/${study.id}`} className="hover:text-[#0F9E99] transition-colors">
                          {study.title}
                        </Link>
                      </h2>
                      
                      <p className="text-xl text-primary/80 dark:text-white/80 font-medium">
                        "{study.hook}"
                      </p>

                      <p className="text-lg text-secondary dark:text-white/60 line-clamp-3">
                        {study.problemStatement}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {study.techStack.slice(0, 3).map((tech) => (
                          <span 
                            key={tech} 
                            className="px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full border border-slate-200 dark:border-white/10 text-secondary dark:text-white/70"
                          >
                            {tech}
                          </span>
                        ))}
                        {study.techStack.length > 3 && (
                          <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full border border-slate-200 dark:border-white/10 text-secondary dark:text-white/70">
                            +{study.techStack.length - 3}
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/blog/${study.id}`}
                        className="inline-flex items-center gap-2 mt-4 text-base font-semibold uppercase tracking-widest text-[#0F9E99] hover:text-[#0d8a85] transition-colors w-fit"
                      >
                        Read Case Study <ArrowRight size={18} />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
            
            {currentSection === 'engineering' && <MyEngineeringBlogs />}
            {currentSection === 'news' && <TechNews />}
            {currentSection === 'milestones' && <TechMilestones />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
