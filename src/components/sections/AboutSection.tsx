import { motion } from 'framer-motion'
import { personalInfo } from '../../data/personalInfo'
import profileImage from '../../assets/profil3-image.png'

const cvPath = new URL('../../assets/cv/Shammah_Mathu_Resume_.pdf', import.meta.url).href

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-lightBg dark:bg-slate-950 w-full overflow-x-hidden">
      <div className="container-default grid gap-16 md:grid-cols-[1.15fr_1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-secondary dark:text-white/60">
              About Me
            </span>
            <h2 className="mt-5 text-3xl font-heading text-primary dark:text-white sm:text-4xl">
              {personalInfo.headline}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-secondary dark:text-white/70">
            {personalInfo.bio}
          </p>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary dark:text-white/60">
              Skills
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {personalInfo.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm dark:bg-slate-900/80 dark:text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={cvPath}
              download="Shammah_Mathu_Resume_.pdf"
              className="inline-flex items-center justify-center rounded-full border border-primary bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-transparent hover:text-primary hover:-translate-y-1 hover:shadow-lg active:scale-95"
            >
              Download Resume
            </a>
            <div className="text-sm text-secondary">
              <p className="dark:text-white/70">
                <span className="font-semibold text-primary dark:text-white">Location:</span>{' '}
                {personalInfo.location}
              </p>
              <p className="dark:text-white/70">
                <span className="font-semibold text-primary dark:text-white">Availability:</span>{' '}
                {personalInfo.availability}
              </p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {personalInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900 dark:shadow-slate-900/40"
              >
                <p className="text-3xl font-semibold text-primary dark:text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-secondary dark:text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[32px] bg-white shadow-xl shadow-slate-900/10 dark:bg-slate-900 dark:shadow-black/40">
            <img 
              src={profileImage}
              alt="Professional portrait"
              className="w-full h-full object-cover aspect-[3/4]"
            />
          </div>
          <div className="absolute -top-8 md:top-auto md:-bottom-8 left-1/2 w-[85%] -translate-x-1/2 rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/10 dark:bg-slate-900 dark:shadow-black/30">
            <p className="text-sm font-semibold text-primary dark:text-white">
              Working with visionary founders
            </p>
            <p className="mt-2 text-sm text-secondary dark:text-white/60">
              I help transform complex ideas into digital experiences that move
              businesses forward.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
