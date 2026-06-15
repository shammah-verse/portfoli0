import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { caseStudies } from '../data/blog'
import { SEO } from '../components/seo/SEO'

export const Blog = () => {
  return (
    <div className="section-padding bg-background dark:bg-slate-950 min-h-screen pt-32">
      <SEO 
        title="Technical Case Studies & Engineering Blog | Mathu" 
        description="Deep dives into complex technical challenges, engineering case studies, and advanced system architecture patterns." 
        url="https://amosverse-portfolio.vercel.app/blog" 
      />
      <div className="container-default">
        <div className="max-w-2xl mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Case Studies
          </span>
          <h1 className="mt-5 text-4xl font-heading text-primary dark:text-white sm:text-5xl">
            Technical Insights & Engineering Solutions.
          </h1>
          <p className="mt-4 text-lg text-secondary dark:text-white/70">
            Deep dives into complex challenges, architecture decisions, and measurable outcomes.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-900/5 transition hover:-translate-y-2 hover:shadow-xl dark:border-white/5 dark:bg-slate-900 dark:shadow-black/30"
            >
              <h2 className="mb-4 text-2xl font-semibold text-primary dark:text-white">
                {study.title}
              </h2>
              <p className="mb-6 text-secondary dark:text-white/70 flex-1 line-clamp-3">
                {study.problemStatement}
              </p>
              <Link
                to={`/blog/${study.id}`}
                className="mt-auto inline-flex items-center text-sm font-semibold uppercase tracking-widest text-[#0F9E99] hover:text-[#0F9E99]/70"
              >
                Read Case Study &rarr;
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
