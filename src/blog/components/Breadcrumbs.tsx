import { ChevronRight } from 'lucide-react'

export type BlogSection = 'case-studies' | 'news' | 'milestones' | 'engineering'

interface BreadcrumbsProps {
  currentSection: BlogSection
  onSectionChange: (section: BlogSection) => void
}

export const Breadcrumbs = ({ currentSection, onSectionChange }: BreadcrumbsProps) => {
  const sections: { id: BlogSection; label: string }[] = [
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'engineering', label: 'Engineering Blogs' },
    { id: 'news', label: 'Tech News' },
    { id: 'milestones', label: 'Tech Milestones' },
  ]

  return (
    <nav className="mb-12">
      <div className="flex items-center text-sm sm:text-base mb-4">
        <span className="text-secondary dark:text-white/60">Home</span>
        <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
        <span className="text-secondary dark:text-white/60">Blog</span>
      </div>
      
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              currentSection === section.id
                ? 'bg-[#0F9E99] text-white shadow-[0_4px_14px_0_rgba(15,158,153,0.39)] hover:shadow-[0_6px_20px_rgba(15,158,153,0.23)] hover:bg-[#0d8a85] transform -translate-y-0.5'
                : 'bg-white/50 dark:bg-slate-900/50 text-secondary dark:text-white/70 hover:text-primary dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:-translate-y-0.5'
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
