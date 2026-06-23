import { motion } from 'framer-motion'
import type { TechNewsItem } from '../data/techNews'
import { SourceAttribution } from './SourceAttribution'

interface NewsCardProps {
  news: TechNewsItem
  index: number
}

export const NewsCard = ({ news, index }: NewsCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-300"
    >
      <div className="mb-4 inline-flex items-center">
        <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F9E99] bg-[#0F9E99]/10 rounded-full">
          {news.category}
        </span>
      </div>
      
      <h3 className="text-xl sm:text-2xl font-semibold font-heading text-primary dark:text-white mb-3 group-hover:text-[#0F9E99] dark:group-hover:text-[#0F9E99] transition-colors">
        {news.title}
      </h3>
      
      <p className="text-base text-secondary dark:text-white/70 leading-relaxed mb-4 flex-grow">
        {news.summary}
      </p>
      
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
        <SourceAttribution 
          sourceName={news.sourceName} 
          sourceUrl={news.sourceUrl} 
          date={news.date} 
        />
      </div>
    </motion.article>
  )
}
