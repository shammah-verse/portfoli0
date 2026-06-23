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
      className="group relative flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-300 overflow-hidden"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img 
          src={news.imageUrl} 
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F9E99] rounded-full shadow-lg">
            {news.category}
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-grow">
        <h3 className="text-xl sm:text-2xl font-semibold font-heading text-primary dark:text-white mb-3 group-hover:text-[#0F9E99] dark:group-hover:text-[#0F9E99] transition-colors line-clamp-2">
          {news.title}
        </h3>
        
        <p className="text-base text-secondary dark:text-white/70 leading-relaxed mb-6 flex-grow line-clamp-3">
          {news.summary}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
          <SourceAttribution 
            sourceName={news.sourceName} 
            sourceUrl={news.sourceUrl} 
            date={news.date} 
          />
        </div>
      </div>
    </motion.article>
  )
}
