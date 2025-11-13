import type { JSX } from 'react'
import { personalInfo } from '../../data/personalInfo'
import { Github, Instagram, Linkedin, MessageCircle, Dribbble } from 'lucide-react'
import { cn } from '../../lib/utils'

const iconMap: Record<string, JSX.Element> = {
  LinkedIn: <Linkedin size={18} />,
  Instagram: <Instagram size={18} />,
  WhatsApp: <MessageCircle size={18} />,
  Dribbble: <Dribbble size={18} />,
  GitHub: <Github size={18} />,
}

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200/40 bg-white text-secondary dark:border-white/10 dark:bg-slate-950 dark:text-white/70">
      <div className="container-default flex flex-col gap-6 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <p className="text-secondary dark:text-white/60">
          © {new Date().getFullYear()} {personalInfo.name}. Crafting premium digital experiences.
        </p>
        <div className="flex items-center gap-4">
          {personalInfo.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-current/10 px-4 py-2 text-sm font-medium transition hover:border-accent hover:text-accent"
            >
              <span className="text-accent">{iconMap[social.label] ?? <span>•</span>}</span>
              <span className={cn('tracking-wide')}>{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

