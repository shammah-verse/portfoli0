import { motion } from 'framer-motion'
import { testimonials } from '../../data/testimonials'

export const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-lightBg dark:bg-slate-950">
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
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
            >
              <span className="text-5xl font-serif text-accent/30">“</span>
              <p className="mt-4 flex-1 text-base leading-relaxed text-secondary dark:text-white/70">
                {testimonial.quote}
              </p>
              <div className="mt-6">
                <p className="text-base font-semibold text-primary dark:text-white">
                  {testimonial.name}
                </p>
                <p className="text-sm uppercase tracking-[0.3em] text-secondary/70 dark:text-white/40">
                  {testimonial.role}
                </p>
                <p className="mt-2 text-sm font-medium text-accent">{testimonial.company}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

