import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
  index: number
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: 'easeOut' }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-lg shadow-slate-900/5 transition hover:-translate-y-2 hover:shadow-xl dark:border-white/5 dark:bg-slate-900 dark:shadow-black/30"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-accent/25 backdrop-blur">
            Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-primary dark:text-white sm:text-[1.35rem]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-secondary dark:text-white/70 sm:text-base">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-lightBg px-3 py-1 text-xs font-semibold text-secondary transition group-hover:bg-accent/10 group-hover:text-accent dark:bg-slate-800 dark:text-white/70"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2 text-sm font-semibold">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-accent transition hover:text-accent/70"
            >
              <ExternalLink size={18} />
              Live View
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-primary transition hover:text-accent dark:text-white"
            >
              <Github size={18} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

