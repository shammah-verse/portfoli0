import { motion } from 'framer-motion'
import { techNewsData } from '../data/techNews'
import { NewsCard } from '../components/NewsCard'

export const TechNews = () => {
  return (
    <motion.div
      key="news"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      <div className="max-w-2xl">
        <h2 className="text-3xl font-heading text-primary dark:text-white sm:text-4xl mb-4">
          Global Tech News
        </h2>
        <p className="text-lg text-secondary dark:text-white/70">
          Curated breakthroughs, announcements, and shifts in the global technology landscape.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {techNewsData.map((news, index) => (
          <NewsCard key={news.id} news={news} index={index} />
        ))}
      </div>
    </motion.div>
  )
}
