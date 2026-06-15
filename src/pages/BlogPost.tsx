import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { caseStudies } from '../data/blog'

export const BlogPost = () => {
  const { id } = useParams()
  const study = caseStudies.find((c) => c.id === id)

  if (!study) {
    return (
      <div className="section-padding bg-background dark:bg-slate-950 min-h-screen pt-32 text-center">
        <h1 className="text-3xl text-primary dark:text-white">Case Study Not Found</h1>
        <Link to="/blog" className="mt-8 inline-flex items-center text-[#0F9E99]">
          <ArrowLeft className="mr-2" size={16} /> Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <article className="section-padding bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24">
      <div className="container-default max-w-3xl">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center text-sm font-semibold uppercase tracking-widest text-secondary hover:text-[#0F9E99] dark:text-white/60 dark:hover:text-[#0F9E99] transition-colors"
        >
          <ArrowLeft className="mr-2" size={16} /> Back to Case Studies
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-heading text-primary dark:text-white sm:text-5xl mb-12">
            {study.title}
          </h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Problem Statement
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {study.problemStatement}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Technical Architecture
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {study.technicalArchitecture}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Key Engineering Decisions
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {study.keyEngineeringDecisions}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Outcomes
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {study.outcomes}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </article>
  )
}
