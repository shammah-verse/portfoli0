import { motion } from 'framer-motion'
import { Code, Palette, Smartphone } from 'lucide-react'
import { servicesData } from '../data/services'
import { SEO } from '../components/seo/SEO'

const iconMap: Record<string, React.ElementType> = {
  Code,
  Palette,
  Smartphone,
}

export const ServicesPage = () => {
  return (
    <div className="bg-background dark:bg-slate-950 min-h-screen pt-32 pb-24">
      <SEO 
        title="Expert Web & Mobile Development Services | Mathu" 
        description="Comprehensive digital solutions from UI/UX design to robust web and mobile development architectures." 
        url="https://amosverse-portfolio.vercel.app/services" 
      />
      <div className="container-default">
        <div className="max-w-3xl mb-16">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Our Services
          </span>
          <h1 className="mt-5 text-4xl font-heading text-primary dark:text-white sm:text-5xl">
            Detailed Service Capabilities & Standalone Apps.
          </h1>
          <p className="mt-6 text-lg text-secondary dark:text-white/70">
            Explore our core competencies detailed in an extensive, wiki-style breakdown. Discover our standalone applications, the technical hurdles we've overcome, and the precise tech stacks we employ.
          </p>
        </div>

        <div className="space-y-24">
          {servicesData.map((service) => {
            const Icon = iconMap[service.iconName] || Code

            return (
              <motion.section
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6 }}
                id={service.id}
                className="scroll-mt-32"
              >
                <div className="border-b border-slate-200 dark:border-white/10 pb-8 mb-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F9E99]/10 text-[#0F9E99]">
                      <Icon size={24} />
                    </div>
                    <h2 className="text-3xl font-heading font-semibold text-primary dark:text-white">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-lg leading-relaxed text-secondary dark:text-white/80 max-w-4xl">
                    {service.detailedDescription}
                  </p>
                </div>

                <div className="space-y-16">
                  {service.apps.map((app) => (
                    <article key={app.id} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
                      <div className="order-2 md:order-1 space-y-6">
                        <div>
                          <h3 className="text-2xl font-semibold text-primary dark:text-white mb-2">
                            {app.name}
                          </h3>
                          <span className="text-sm font-medium text-secondary dark:text-white/60">
                            Completed: {app.date}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {app.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-lightBg px-3 py-1 text-xs font-semibold text-secondary dark:bg-slate-800 dark:text-white/70"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#0F9E99] mb-2">
                              Problem Encountered
                            </h4>
                            <p className="text-secondary dark:text-white/80 leading-relaxed">
                              {app.problemEncountered}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#0F9E99] mb-2">
                              Solution & Outcomes
                            </h4>
                            <p className="text-secondary dark:text-white/80 leading-relaxed">
                              {app.solution}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="order-1 md:order-2">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg border border-slate-200/50 dark:border-white/5">
                          <img
                            src={app.screenshot}
                            alt={`${app.name} interface`}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
