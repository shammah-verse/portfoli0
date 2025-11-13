import { motion } from 'framer-motion'
import { projects } from '../../data/projects'
import { ProjectCard } from '../ui/ProjectCard'

export const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding bg-background dark:bg-slate-950">
      <div className="container-default space-y-12">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Portfolio
          </span>
          <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
            Recent collaborations and elevated digital experiences.
          </h2>
          <p className="mt-4 text-lg text-secondary dark:text-white/70">
            A selection of premium engagements across e-commerce, SaaS, and product innovation.
            Each project is crafted with meticulous attention to detail and measurable outcomes.
          </p>
        </div>
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7 lg:gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

