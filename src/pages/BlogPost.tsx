import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { caseStudies } from '../data/blog'
import { SEO } from '../components/seo/SEO'
import { useEffect } from 'react'

export const BlogPost = () => {
  const { id } = useParams()
  const post = caseStudies.find((p) => p.id === id)

  // Quick scroll to hash on load if present
  useEffect(() => {
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [id])

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary dark:text-white mb-4">Case Study Not Found</h1>
          <Link to="/blog" className="text-[#0F9E99] hover:underline">
            Return to Directory
          </Link>
        </div>
      </div>
    )
  }

  const sections = [
    { id: 'overview', title: 'The Challenge' },
    { id: 'architecture', title: 'Technical Architecture' },
    { id: 'timeline', title: 'Development Timeline' },
    { id: 'decisions', title: 'Key Decisions' },
    { id: 'outcomes', title: 'Results & Outcomes' },
  ]

  return (
    <article className="bg-background dark:bg-slate-950 min-h-screen pb-32">
      <SEO 
        title={`${post.title} | Technical Case Study`} 
        description={post.hook} 
        type="article"
        url={`https://amosverse-portfolio.vercel.app/blog/${post.id}`} 
      />

      {/* Massive Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-16">
        <div className="absolute inset-0 z-0">
          <img src={post.heroImage} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="container-default relative z-10 w-full">
          <Link
            to="/blog"
            className="mb-8 inline-flex items-center text-sm font-semibold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="mr-2" size={16} /> Back to Directory
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 text-sm font-semibold text-[#0F9E99] tracking-widest uppercase mb-4">
              <span>{post.dates}</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-semibold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-2xl text-white/90 font-medium max-w-3xl">
              {post.hook}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <div className="border-b border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="container-default py-4 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-6 text-sm font-medium uppercase tracking-wider text-secondary dark:text-white/60 whitespace-nowrap">
            <span className="text-primary dark:text-white">Tech Stack:</span>
            {post.techStack.map((tech) => (
              <span key={tech} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F9E99]" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="container-default mt-16 lg:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-16 lg:gap-24">
          
          {/* Sticky Sidebar Navigation */}
          <aside className="hidden lg:block">
            <div className="sticky top-32 space-y-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary dark:text-white/50 mb-6">
                Contents
              </h3>
              <nav className="flex flex-col gap-4">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-sm font-medium text-secondary dark:text-white/60 hover:text-[#0F9E99] dark:hover:text-[#0F9E99] transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Article Content */}
          <div className="max-w-3xl prose prose-lg prose-slate dark:prose-invert">
            
            <motion.section 
              id="overview"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-20 scroll-mt-32"
            >
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-6">The Challenge</h2>
              <p className="text-xl leading-relaxed text-secondary dark:text-white/80 first-letter:text-6xl first-letter:font-heading first-letter:font-bold first-letter:text-primary dark:first-letter:text-white first-letter:mr-3 first-letter:float-left">
                {post.problemStatement}
              </p>
            </motion.section>

            <motion.section 
              id="architecture"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-20 scroll-mt-32"
            >
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-6">Technical Architecture</h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.technicalArchitecture}
              </p>
            </motion.section>

            <motion.section 
              id="timeline"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-20 scroll-mt-32"
            >
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-8">Development Timeline</h2>
              <div className="space-y-12">
                {post.steps.map((step, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-slate-200 dark:border-white/10">
                    <div className="absolute w-4 h-4 rounded-full bg-[#0F9E99] -left-[9px] top-1.5 ring-4 ring-white dark:ring-slate-950" />
                    <h3 className="text-xl font-semibold text-primary dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-lg text-secondary dark:text-white/70">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section 
              id="decisions"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-20 scroll-mt-32"
            >
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-6">Key Engineering Decisions</h2>
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-white/5">
                <p className="text-lg leading-relaxed text-primary dark:text-white/90 italic font-medium">
                  "{post.keyEngineeringDecisions}"
                </p>
              </div>
            </motion.section>

            <motion.section 
              id="outcomes"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="scroll-mt-32"
            >
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-6">Results & Outcomes</h2>
              <p className="text-lg leading-relaxed text-secondary dark:text-white/80">
                {post.outcomes}
              </p>
            </motion.section>

          </div>
        </div>
      </div>
    </article>
  )
}
