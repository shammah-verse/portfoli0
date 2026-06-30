import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { projects } from '../../data/projects'
import { ProjectCard } from '../ui/ProjectCard'
import { HeroAnimation } from '../ui/HeroAnimation'
import { Button } from '../ui/Button'

export const PortfolioSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleCount, setVisibleCount] = useState(3)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const projectsY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section ref={sectionRef} id="portfolio" className="section-padding bg-background dark:bg-slate-950 relative overflow-hidden w-full">
      {/* SVG Animation with Parallax */}
      <div className="absolute inset-0 z-0 hidden md:block">
        <HeroAnimation containerRef={sectionRef} />
      </div>
      <div className="container-default space-y-12 relative z-10">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Portfolio
          </span>
          <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
            Recent collaborations and elevated digital experiences.
          </h2>
          <p className="mt-4 text-lg text-secondary dark:text-white/70">
            A selection of my personal portfolio projects spanning e-commerce, SaaS, and product innovation.
            Each project is crafted with meticulous attention to detail and measurable outcomes.
          </p>
        </div>
        <motion.div
          style={{ y: projectsY }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7 lg:gap-8 auto-rows-fr"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {projects.slice(0, visibleCount).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
        
        {visibleCount < projects.length && (
          <div className="flex justify-center mt-12">
            <Button variant="primary" onClick={() => setVisibleCount((prev) => prev + 3)}>
              Load More Projects
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

