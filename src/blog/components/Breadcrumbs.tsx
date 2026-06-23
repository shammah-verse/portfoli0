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
    <nav className="flex items-center space-x-2 text-sm sm:text-base mb-8 overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center whitespace-nowrap">
        <span className="text-secondary dark:text-white/60">Home</span>
        <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
        <span className="text-secondary dark:text-white/60">Blog</span>
        <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
      </div>
      
      <div className="flex items-center space-x-2 sm:space-x-4 bg-white/50 dark:bg-slate-900/50 p-1 rounded-full border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              currentSection === section.id
                ? 'bg-[#0F9E99] text-white shadow-md'
                : 'text-secondary dark:text-white/70 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
