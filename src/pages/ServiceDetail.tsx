import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Code, Palette, Smartphone } from 'lucide-react'
import { servicesData } from '../data/services'
import { SEO } from '../components/seo/SEO'
import { useEffect } from 'react'

const iconMap: Record<string, React.ElementType> = {
  Code,
  Palette,
  Smartphone,
}

export const ServiceDetail = () => {
  const { id } = useParams()
  const service = servicesData.find((s) => s.id === id)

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

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary dark:text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-[#0F9E99] hover:underline">
            Return to Services Directory
          </Link>
        </div>
      </div>
    )
  }

  const Icon = iconMap[service.iconName] || Code

  return (
    <article className="bg-background dark:bg-slate-950 min-h-screen pb-32">
      <SEO 
        title={`${service.title} Services | Mathu`} 
        description={service.shortDescription} 
        url={`https://amosverse-portfolio.vercel.app/services/${service.id}`} 
      />

      {/* Hero Section with Abstract Animated Pattern Background instead of image */}
      <section className="relative w-full pt-40 pb-24 overflow-hidden bg-slate-900 flex items-center">
        {/* Abstract Background Gradients */}
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0F9E99] rounded-full mix-blend-screen filter blur-[120px] animate-blob" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000" />
          <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000" />
        </div>
        
        <div className="container-default relative z-10 w-full">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center text-sm font-semibold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="mr-2" size={16} /> Service Directory
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-sm border border-white/20">
              <Icon size={40} />
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-semibold text-white mb-6 leading-tight">
              {service.title}
            </h1>
            <p className="text-2xl text-white/90 font-medium max-w-3xl leading-relaxed">
              {service.detailedDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Layout with Floating Sidebar */}
      <div className="container-default mt-16 lg:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 lg:gap-24">
          
          {/* Floating Sidebar Navigation */}
          <aside className="hidden lg:block relative z-20">
            <div className="sticky top-32 space-y-8 p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-900/5 dark:shadow-black/20">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary dark:text-white/50 mb-6">
                Featured Apps
              </h3>
              <nav className="flex flex-col gap-5">
                {service.apps.map((app) => (
                  <a
                    key={app.id}
                    href={`#${app.id}`}
                    className="group flex flex-col gap-1 text-sm font-medium text-secondary dark:text-white/60 hover:text-[#0F9E99] dark:hover:text-[#0F9E99] transition-colors"
                  >
                    <span className="font-bold text-primary dark:text-white group-hover:text-[#0F9E99] transition-colors">{app.name}</span>
                    <span className="text-xs opacity-70">Completed: {app.date}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Apps Showcase (Overlapping Glassmorphic Layout) */}
          <div className="flex flex-col gap-32">
            {service.apps.map((app, index) => (
              <motion.section 
                key={app.id}
                id={app.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="scroll-mt-32 relative"
              >
                {/* Image Container */}
                <div className="w-full lg:w-4/5 h-[500px] rounded-3xl overflow-hidden shadow-2xl relative">
                  <img 
                    src={app.screenshot} 
                    alt={app.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                </div>

                {/* Overlapping Glass Panel */}
                <div className={`relative -mt-32 lg:-mt-64 z-10 w-11/12 sm:w-4/5 lg:w-[120%] p-8 sm:p-12 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border border-white/20 dark:border-white/10 shadow-2xl ${
                  index % 2 === 0 ? 'ml-auto' : 'mr-auto'
                }`}>
                  <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-primary dark:text-white mb-2">
                    {app.name}
                  </h2>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {app.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#0F9E99]/10 text-[#0F9E99] border border-[#0F9E99]/20">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary dark:text-white/50 mb-3">
                        The Problem
                      </h4>
                      <p className="text-lg leading-relaxed text-primary dark:text-white/80">
                        {app.problemEncountered}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F9E99] mb-3">
                        Solution & Outcome
                      </h4>
                      <p className="text-lg leading-relaxed text-primary dark:text-white/80">
                        {app.solution}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.section>
            ))}
          </div>

        </div>
      </div>
    </article>
  )
}
