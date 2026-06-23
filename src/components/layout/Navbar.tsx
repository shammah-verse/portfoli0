import { useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'
import { Instagram, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import { navigationItems } from '../../data/navigation'
import { Button } from '../ui/Button'
import { NavLink } from '../ui/NavLink'
import { useScrollDetection } from '../../hooks/useScrollDetection'
import { cn } from '../../lib/utils'
import { useTheme } from '../../hooks/useTheme'
import { personalInfo } from '../../data/personalInfo'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const isScrolled = useScrollDetection()

  const toggleMenu = () => setIsMenuOpen((open) => !open)

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent transition duration-500 ease-out',
        'bg-white/80 backdrop-blur-md dark:bg-slate-950/80',
        theme === 'dark' ? 'text-white' : 'text-primary',
        isScrolled && 'border-white/10 backdrop-blur-xl dark:border-white/5 shadow-sm',
        'w-full overflow-x-hidden',
      )}
    >
      <div className="container-default flex items-center justify-between py-3 sm:py-4 w-full max-w-full gap-4 xl:gap-8">
        <div className="flex-1 flex justify-start">
          <button
            type="button"
            onClick={() => {
              if (window.location.pathname !== '/') {
                window.location.href = '/'
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="text-3xl font-logo font-bold tracking-widest flex-shrink-0 text-primary dark:text-white transition-colors duration-500"
          >
            maThu
          </button>
        </div>
        <nav className="hidden items-center justify-center gap-3 xl:gap-5 lg:flex flex-1">
          {navigationItems.map((item) => (
            <NavLink key={item.to} to={item.to} label={item.label} />
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex flex-1 justify-end">
          <Button
            variant="primary"
            className="flex-shrink-0 whitespace-nowrap"
            onClick={() => {
              if (window.location.pathname !== '/') {
                window.location.href = '/#contact'
              } else {
                const element = document.getElementById('contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }
            }}
          >
            Start a Project
          </Button>
          <div className="flex items-center gap-4 ml-2">
            <a
              href={personalInfo.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-shrink-0 items-center justify-center h-8 w-8 rounded-full transition duration-200 hover:bg-[#0F9E99]/10 hover:text-[#0F9E99] text-secondary dark:text-white/60 dark:hover:text-[#0F9E99]"
              aria-label="WhatsApp"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.48 2 2 6.48 2 12c0 1.76.46 3.4 1.25 4.84L2 22l5.31-1.19A9.944 9.944 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.06 13.91c-.24.68-1.42 1.28-2.02 1.34-.56.06-1.25.13-3.76-.9-3.02-1.24-4.98-4.36-5.13-4.57-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.2 1.05-2.5.26-.27.56-.34.75-.34.19 0 .38 0 .54.01.17.01.39-.06.61.47.23.54.79 1.93.86 2.07.07.13.11.29.02.48-.09.19-.13.31-.26.46-.13.15-.28.32-.39.45-.13.15-.28.32-.12.59.15.26.68 1.13 1.48 1.84.99.88 1.83 1.15 2.1 1.28.26.13.41.11.56-.06.15-.17.65-.75.82-1.01.17-.26.34-.22.58-.13.24.09 1.54.73 1.8.86.26.13.43.22.49.34.06.13.06.75-.18 1.43z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href={personalInfo.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-shrink-0 items-center justify-center h-8 w-8 rounded-full transition duration-200 hover:bg-[#0F9E99]/10 hover:text-[#0F9E99] text-secondary dark:text-white/60 dark:hover:text-[#0F9E99]"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-shrink-0 items-center justify-center h-8 w-8 rounded-full transition duration-200 hover:bg-[#0F9E99]/10 hover:text-[#0F9E99] text-secondary dark:text-white/60 dark:hover:text-[#0F9E99]"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex flex-shrink-0 h-10 w-10 items-center justify-center rounded-full border border-current/20 transition hover:border-[#0F9E99] hover:text-[#0F9E99]"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <button
          type="button"
          onClick={toggleMenu}
          className={cn(
            'inline-flex items-center justify-center rounded-full border border-current/20 p-2 transition lg:hidden',
            'hover:border-[#0F9E99] hover:text-[#0F9E99]',
          )}
        >
          <span className="sr-only">Toggle navigation</span>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden bg-white/95 text-primary backdrop-blur-xl dark:bg-slate-950/95 dark:text-white border-t border-slate-200/50 dark:border-white/10"
          >
            <div className="container-default flex flex-col gap-6 py-6 px-4 sm:px-6">
              {navigationItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <NavLink
                    to={item.to}
                    label={item.label}
                    className="block text-lg font-medium tracking-wide capitalize"
                    onClick={handleNavClick}
                  />
                </motion.div>
              ))}
              <Button
                variant="primary"
                onClick={() => {
                  if (window.location.pathname !== '/') {
                    window.location.href = '/#contact'
                  } else {
                    const element = document.getElementById('contact')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }
                  handleNavClick()
                }}
              >
                Start a Project
              </Button>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition hover:border-[#0F9E99] hover:text-[#0F9E99]"
                >
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <a
                  href={personalInfo.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-current/20 p-2 transition hover:border-[#0F9E99] hover:text-[#0F9E99]"
                  aria-label="WhatsApp"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.48 2 2 6.48 2 12c0 1.76.46 3.4 1.25 4.84L2 22l5.31-1.19A9.944 9.944 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.06 13.91c-.24.68-1.42 1.28-2.02 1.34-.56.06-1.25.13-3.76-.9-3.02-1.24-4.98-4.36-5.13-4.57-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.2 1.05-2.5.26-.27.56-.34.75-.34.19 0 .38 0 .54.01.17.01.39-.06.61.47.23.54.79 1.93.86 2.07.07.13.11.29.02.48-.09.19-.13.31-.26.46-.13.15-.28.32-.39.45-.13.15-.28.32-.12.59.15.26.68 1.13 1.48 1.84.99.88 1.83 1.15 2.1 1.28.26.13.41.11.56-.06.15-.17.65-.75.82-1.01.17-.26.34-.22.58-.13.24.09 1.54.73 1.8.86.26.13.43.22.49.34.06.13.06.75-.18 1.43z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-current/20 p-2 transition hover:border-[#0F9E99] hover:text-[#0F9E99]"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-current/20 p-2 transition hover:border-[#0F9E99] hover:text-[#0F9E99]"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

