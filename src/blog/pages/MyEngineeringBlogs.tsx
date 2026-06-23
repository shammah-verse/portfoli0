import { motion } from 'framer-motion'
import { engineeringBlogsData } from '../data/engineeringBlogs'
import { BlogCard } from '../components/BlogCard'

export const MyEngineeringBlogs = () => {
  return (
    <motion.div
      key="engineering"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      <div className="max-w-2xl">
        <h2 className="text-3xl font-heading text-primary dark:text-white sm:text-4xl mb-4">
          App Engineering Blogs
        </h2>
        <p className="text-lg text-secondary dark:text-white/70">
          Deep dives into system architecture, frontend performance, and full-stack development patterns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {engineeringBlogsData.map((blog, index) => (
          <BlogCard key={blog.id} blog={blog} index={index} />
        ))}
      </div>
    </motion.div>
  )
}
