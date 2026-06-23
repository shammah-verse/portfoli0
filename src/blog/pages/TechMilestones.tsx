import { motion } from 'framer-motion'
import { milestonesData } from '../data/milestones'
import { MilestoneCard } from '../components/MilestoneCard'

export const TechMilestones = () => {
  return (
    <motion.div
      key="milestones"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      <div className="max-w-2xl">
        <h2 className="text-3xl font-heading text-primary dark:text-white sm:text-4xl mb-4">
          Technology Milestones
        </h2>
        <p className="text-lg text-secondary dark:text-white/70">
          A timeline of monumental events and paradigm shifts in software engineering and computing.
        </p>
      </div>

      <div className="max-w-4xl space-y-0">
        {milestonesData.map((milestone, index) => (
          <MilestoneCard key={milestone.id} milestone={milestone} index={index} />
        ))}
      </div>
    </motion.div>
  )
}
