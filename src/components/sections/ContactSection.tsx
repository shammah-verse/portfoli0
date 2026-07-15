import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Instagram, Linkedin, MessageCircle, Github, Dribbble } from 'lucide-react'
import type { JSX } from 'react'
import { personalInfo } from '../../data/personalInfo'
import { ContactForm } from '../ui/ContactForm'

export const ContactSection = () => {
  const iconMap: Record<string, JSX.Element> = {
    LinkedIn: <Linkedin size={20} />,
    Instagram: <Instagram size={20} />,
    WhatsApp: <MessageCircle size={20} />,
    Dribbble: <Dribbble size={20} />,
    GitHub: <Github size={20} />,
  }
  return (
    <section id="contact" className="section-padding bg-lightBg dark:bg-slate-950 w-full overflow-x-hidden">
      <div className="container-default grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div>
              <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60 block mb-4">
                Let's Build Something Exceptional Together.
              </span>
            <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
              Let's design a premium experience together.
            </h2>
            <p className="mt-4 text-lg text-secondary dark:text-white/70">
              Share your goals, timeline, and aspirations. Expect a tailored response within 24
              hours with next steps and collaboration details.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-secondary dark:text-white/70">
              <Mail size={20} className="text-[#0F9E99]" />
              <a
                href={`mailto:${personalInfo.contactEmail}`}
                className="text-primary transition hover:text-[#0F9E99] dark:text-white"
              >
                {personalInfo.contactEmail}
              </a>
            </div>
            <div className="flex items-center gap-3 text-secondary dark:text-white/70">
              <Phone size={20} className="text-[#0F9E99]" />
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-primary transition hover:text-[#0F9E99] dark:text-white"
              >
                {personalInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-3 text-secondary dark:text-white/70">
              <MapPin size={20} className="text-[#0F9E99]" />
              <span>{personalInfo.location}</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary dark:text-white/60">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {personalInfo.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#0F9E99]"
                  aria-label={social.label}
                >
                  {iconMap[social.label] ?? <span>•</span>}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-dashed border-[#0F9E99]/30 bg-white/70 p-6 text-sm text-secondary dark:bg-slate-900/60 dark:text-white/70">
            <p>
              <span className="font-semibold text-primary dark:text-white">Project Fit:</span> Ideal
              for web development, product design systems, and high-impact redesigns seeking
              measurable business growth.
            </p>
          </div>
        </motion.div>
        <ContactForm />
      </div>
    </section>
  )
}

