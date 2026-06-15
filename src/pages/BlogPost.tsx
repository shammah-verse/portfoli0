import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { caseStudies } from '../data/blog'
import { SEO } from '../components/seo/SEO'

export const BlogPost = () => {
  const { id } = useParams()
  const post = caseStudies.find((p) => p.id === id)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary dark:text-white mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-[#0F9E99] hover:underline">
            Return to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24">
      <SEO 
        title={`${post.title} | Technical Case Study`} 
        description={post.problemStatement} 
        type="article"
        url={`https://amosverse-portfolio.vercel.app/blog/${post.id}`} 
      />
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
            {post.title}
          </h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Problem Statement
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.problemStatement}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Technical Architecture
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.technicalArchitecture}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Key Engineering Decisions
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.keyEngineeringDecisions}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary dark:text-white mb-4 uppercase tracking-widest text-[#0F9E99]">
                Outcomes
              </h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.outcomes}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </article>
  )
}
