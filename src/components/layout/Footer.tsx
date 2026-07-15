import { personalInfo } from '../../data/personalInfo'

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200/40 bg-white text-secondary dark:border-white/10 dark:bg-slate-950 dark:text-white/70 w-full overflow-x-hidden">
      <div className="container-default flex flex-col gap-6 py-10 text-sm md:flex-row md:items-center md:justify-center">
        <p className="text-secondary dark:text-white/60 text-center">
          © {new Date().getFullYear()} {personalInfo.name}. Transforming ideas into reliable, production-ready applications.
        </p>
      </div>
    </footer>
  )
}

