import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Code, Palette, Smartphone, Zap, Search, BarChart3 } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Custom, responsive websites built with modern frameworks and best practices for optimal performance and user experience.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Beautiful, intuitive interfaces designed with user-centered principles to create engaging digital experiences.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Solutions',
    description:
      'Progressive web apps and mobile-optimized solutions that work seamlessly across all devices and platforms.',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description:
      'Speed optimization and performance tuning to ensure your website loads quickly and runs smoothly.',
  },
  {
    icon: Search,
    title: 'SEO, GEO & Analytics',
    description:
      'Search engine optimization, Google Engine Optimisation, and analytics integration to improve visibility and track meaningful metrics.',
  },
  {
    icon: BarChart3,
    title: 'Digital Strategy',
    description:
      'Strategic planning and consultation to align your digital presence with your business goals and objectives.',
  },
]

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-lightBg dark:bg-slate-950 w-full overflow-x-hidden">
      <div className="container-default space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Services We Offer
          </span>
          <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
            Comprehensive digital solutions tailored to your needs.
          </h2>
          <p className="mt-4 text-lg text-secondary dark:text-white/70">
            From concept to launch, we deliver end-to-end services that transform your digital presence
            and drive measurable results.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col rounded-3xl border border-slate-200/70 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F9E99]/10 text-[#0F9E99] transition group-hover:bg-[#0F9E99] group-hover:text-white">
                <service.icon size={28} />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-primary dark:text-white">
                {service.title}
              </h3>
              <p className="text-base leading-relaxed text-secondary dark:text-white/70">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <Link
            to="/services"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#0F9E99] px-8 text-sm font-semibold tracking-wide text-white transition duration-300 hover:bg-[#0d8a85] shadow-lg shadow-[#0F9E99]/25 hover:-translate-y-1 active:scale-95"
          >
            View Detailed Services
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

