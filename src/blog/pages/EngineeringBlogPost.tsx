import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { engineeringBlogsData } from '../data/engineeringBlogs'
import { SEO } from '../../components/seo/SEO'
import { useEffect } from 'react'

const renderContent = (content: string) => {
  const blocks = content.trim().split('\n\n')
  let inCodeBlock = false
  let codeContent = ''

  const rendered: any[] = []

  blocks.forEach((block, index) => {
    if (block.startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true
        codeContent = block.replace(/```[a-z]*\n/, '') + '\n\n'
        return
      } else {
        inCodeBlock = false
        codeContent += block.replace(/```/, '')
        rendered.push(
          <pre key={index} className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto mb-6 text-sm">
            <code>{codeContent.trim()}</code>
          </pre>
        )
        return
      }
    }

    if (inCodeBlock) {
      codeContent += block + '\n\n'
      return
    }

    if (block.startsWith('# ')) {
      rendered.push(
        <h1 key={index} className="text-4xl sm:text-5xl font-heading font-bold text-primary dark:text-white mb-8 mt-12">
          {block.replace('# ', '')}
        </h1>
      )
    } else if (block.startsWith('## ')) {
      rendered.push(
        <h2 key={index} className="text-2xl sm:text-3xl font-heading font-semibold text-primary dark:text-white mb-6 mt-10">
          {block.replace('## ', '')}
        </h2>
      )
    } else if (block.startsWith('- ') || block.startsWith('1. ')) {
      const listItems = block.split('\n').map((item, i) => (
        <li key={i} className="mb-2 ml-4 list-disc text-secondary dark:text-white/80">
          {item.replace(/^-\s/, '').replace(/^\d+\.\s/, '')}
        </li>
      ))
      rendered.push(
        <ul key={index} className="mb-6 space-y-2">
          {listItems}
        </ul>
      )
    } else {
      rendered.push(
        <p key={index} className="text-lg leading-relaxed text-secondary dark:text-white/80 mb-6">
          {block}
        </p>
      )
    }
  })

  return rendered
}

export const EngineeringBlogPost = () => {
  const { id } = useParams()
  const post = engineeringBlogsData.find((p) => p.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary dark:text-white mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-[#0F9E99] hover:underline">
            Return to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="bg-background dark:bg-slate-950 min-h-screen pt-24 pb-32">
      <SEO 
        title={`${post.title} | Engineering Blog`} 
        description={post.summary} 
        type="article"
        url={`https://amosverse-portfolio.vercel.app${post.url}`} 
      />

      <div className="container-default max-w-4xl">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center text-sm font-semibold uppercase tracking-widest text-secondary hover:text-[#0F9E99] transition-colors"
        >
          <ArrowLeft className="mr-2" size={16} /> Back to Blog
        </Link>
        
        {post.thumbnailUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-[40vh] min-h-[300px] mb-12 rounded-3xl overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10" />
            <img src={post.thumbnailUrl} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12 border-b border-slate-200 dark:border-white/10 pb-8"
        >
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-secondary dark:text-white/60 mb-6">
            <time dateTime={post.publishDate}>
              {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </time>
            <span>•</span>
            <span>{post.readingTime}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-[#0F9E99]/10 text-[#0F9E99] rounded-full text-xs font-semibold uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg prose-slate dark:prose-invert max-w-none"
        >
          {renderContent(post.content)}
        </motion.div>
      </div>
    </article>
  )
}
