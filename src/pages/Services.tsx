import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Code, Palette, Smartphone, ArrowRight } from 'lucide-react'
import { servicesData } from '../data/services'
import { SEO } from '../components/seo/SEO'

const iconMap: Record<string, React.ElementType> = {
  Code,
  Palette,
  Smartphone,
}

export const ServicesPage = () => {
  return (
    <div className="bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24 overflow-hidden">
      <SEO 
        title="Expert Web & Mobile Development Services | Mathu" 
        description="Comprehensive digital solutions from UI/UX design to robust web and mobile development architectures." 
        url="https://amosverse-portfolio.vercel.app/services" 
      />
      
      {/* Abstract Background Elements */}
      <div className="absolute top-40 -left-20 w-72 h-72 bg-[#0F9E99]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-96 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-default relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#0F9E99]">
            Service Directory
          </span>
          <h1 className="mt-5 text-4xl font-heading text-primary dark:text-white sm:text-5xl md:text-6xl leading-tight">
            Our Digital Capabilities.
          </h1>
          <p className="mt-6 text-xl text-secondary dark:text-white/70">
            Explore our core competencies detailed in an extensive breakdown. We craft highly scalable systems, immersive mobile applications, and intuitive user experiences.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Code

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative rounded-3xl overflow-hidden p-8 flex flex-col h-full ${
                  index === 0 ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 border-none text-white shadow-2xl' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-900/5 dark:shadow-black/20'
                }`}
              >
                {index === 0 && (
                  <div className="absolute inset-0 bg-[#0F9E99]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                )}

                <div className={`mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${
                  index === 0 ? 'bg-white/10 text-white' : 'bg-[#0F9E99]/10 text-[#0F9E99]'
                }`}>
                  <Icon size={32} />
                </div>
                
                <h2 className={`text-2xl font-semibold mb-4 font-heading ${
                  index === 0 ? 'text-white' : 'text-primary dark:text-white'
                }`}>
                  {service.title}
                </h2>
                
                <p className={`text-lg mb-8 leading-relaxed flex-1 ${
                  index === 0 ? 'text-white/80' : 'text-secondary dark:text-white/70'
                }`}>
                  {service.shortDescription}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                      index === 0 ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-secondary dark:text-white/70'
                    }`}>
                      {service.apps.length} Built Apps
                    </span>
                  </div>

                  <Link
                    to={`/services/${service.id}`}
                    className={`inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors ${
                      index === 0 ? 'text-white hover:text-white/70' : 'text-[#0F9E99] hover:text-[#0d8a85]'
                    }`}
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
