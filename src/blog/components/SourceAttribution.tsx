import { ExternalLink } from 'lucide-react'

interface SourceAttributionProps {
  sourceName: string
  sourceUrl: string
  date: string
}

export const SourceAttribution = ({ sourceName, sourceUrl, date }: SourceAttributionProps) => {
  return (
    <div className="flex items-center gap-3 text-sm text-secondary dark:text-white/50 mt-4">
      <span className="font-medium text-slate-700 dark:text-white/80">{sourceName}</span>
      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
      <span>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      <a 
        href={sourceUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="ml-auto inline-flex items-center gap-1 text-[#0F9E99] hover:text-[#0d8a85] transition-colors"
        aria-label={`Read article on ${sourceName}`}
      >
        <span>Read</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  )
}
