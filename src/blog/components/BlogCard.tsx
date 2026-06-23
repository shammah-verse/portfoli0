import { motion } from 'framer-motion'
import type { EngineeringBlog } from '../data/engineeringBlogs'
import { Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface BlogCardProps {
  blog: EngineeringBlog
  index: number
}

export const BlogCard = ({ blog, index }: BlogCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-300"
    >
      <div className="flex flex-wrap gap-2 mb-5">
        {blog.tags.map((tag) => (
          <span 
            key={tag}
            className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      
      <h3 className="text-xl sm:text-2xl font-semibold font-heading text-primary dark:text-white mb-3 group-hover:text-[#0F9E99] dark:group-hover:text-[#0F9E99] transition-colors">
        {blog.title}
      </h3>
      
      <p className="text-base text-secondary dark:text-white/70 leading-relaxed mb-6 flex-grow">
        {blog.summary}
      </p>
      
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-5">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-primary dark:text-white">{blog.author}</span>
          <div className="flex items-center gap-2 text-xs text-secondary dark:text-white/50 mt-1">
            <span>{new Date(blog.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readingTime}</span>
          </div>
        </div>
        
        <Link 
          to={blog.url}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0F9E99]/10 text-[#0F9E99] group-hover:bg-[#0F9E99] group-hover:text-white transition-all duration-300 shadow-sm"
          aria-label={`Read ${blog.title}`}
        >
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </motion.article>
  )
}
