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

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <img 
            src={milestone.imageUrl} 
            alt={milestone.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        
        <div className="p-6 sm:p-8 flex flex-col justify-center w-full md:w-3/5">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F9E99] bg-[#0F9E99]/10 px-3 py-1 rounded-full">
              <Target className="w-4 h-4" />
              <span>{milestone.region}</span>
            </div>
            <time dateTime={milestone.date} className="text-sm font-medium text-secondary dark:text-white/50">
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
      </div>
    </motion.div>
  )
}
