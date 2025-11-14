import { motion } from 'framer-motion'
import { testimonials } from '../../data/testimonials'

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-lightBg dark:bg-slate-950 w-full overflow-x-hidden pt-8 sm:pt-12 md:pt-16">
      <div className="container-default space-y-12">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
            Testimonials
          </span>
          <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
            Trusted by forward-thinking teams around the globe.
          </h2>
          <p className="mt-4 text-lg text-secondary dark:text-white/70">
            Hear how we translate ambitious digital goals into measurable outcomes and exceptional
            customer experiences.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
            >
              {/* Profile Image and Details at Top */}
              <div className="flex items-start gap-4 mb-4 flex-shrink-0">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-14 w-14 flex-shrink-0 rounded-full object-cover border-2 border-white shadow-md dark:border-slate-800"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-base font-semibold text-primary dark:text-white leading-tight">
                    {testimonial.name}
                  </p>
                  <p className="text-sm uppercase tracking-[0.3em] text-secondary/70 dark:text-white/40 leading-tight mt-1">
                    {testimonial.role}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F9E99] leading-tight">{testimonial.company}</p>
                </div>
              </div>
              <p className="mt-2 flex-1 text-base leading-relaxed text-secondary dark:text-white/70 break-words">
                {testimonial.quote}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

