import { motion } from 'framer-motion'
import type { Milestone } from '../data/milestones'
import { ExternalLink, Target } from 'lucide-react'

interface MilestoneCardProps {
  milestone: Milestone
  index: number
}

export const MilestoneCard = ({ milestone, index }: MilestoneCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 sm:pl-12 py-6 group"
    >
      {/* Timeline Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 group-last:bg-transparent" />
      
      {/* Timeline Dot */}
      <div className="absolute left-[-5px] top-8 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-[#0F9E99] shadow-[0_0_10px_rgba(15,158,153,0.5)]" />

      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-300">
        <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-[#0F9E99]">
          <Target className="w-4 h-4" />
          <time dateTime={milestone.date}>
            {new Date(milestone.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </time>
        </div>
        
        <h3 className="text-xl sm:text-2xl font-semibold font-heading text-primary dark:text-white mb-4">
          {milestone.title}
        </h3>
        
        <p className="text-base text-secondary dark:text-white/70 leading-relaxed mb-4">
          {milestone.impact}
        </p>

        {milestone.sourceUrl && (
          <a 
            href={milestone.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-[#0F9E99] dark:text-slate-400 dark:hover:text-[#0F9E99] transition-colors"
          >
            <span>View Announcement</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  )
}
