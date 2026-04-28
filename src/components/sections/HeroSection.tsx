import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-scroll'
import { ArrowUpRight, Sparkles, Star, Wand2, Orbit } from 'lucide-react'
import { personalInfo } from '../../data/personalInfo'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'
import { HeroAnimation } from '../ui/HeroAnimation'

const animatedWords = ['Engagement', 'Excellence', 'Success', 'Growth', 'Conversion', 'Innovation']

const doodles = [
  { Icon: Sparkles, className: 'hidden sm:block top-16 left-[12%]', delay: 0 },
  { Icon: Star, className: 'hidden sm:block top-24 right-[10%]', delay: 1.2 },
  { Icon: Wand2, className: 'bottom-24 left-[18%] hidden sm:block md:left-[22%]', delay: 2.1 },
  { Icon: ArrowUpRight, className: 'bottom-28 right-[15%] hidden sm:block', delay: 1.7 },
  { Icon: Orbit, className: 'top-1/2 left-10 hidden md:block', delay: 0.8 },
]

export const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 150])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % animatedWords.length)
    }, 2800)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden text-primary dark:text-white w-full"
    >
      {/* Video Background with Parallax */}
      <motion.div
        style={{ y: videoY }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-[120%] w-full object-cover"
          style={{ minHeight: '100vh' }}
        >
          <source
            src="https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_30fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-hero-gradient dark:bg-hero-gradient-dark mix-blend-overlay opacity-60" />
      </motion.div>
      <div className="absolute inset-0 z-[1] opacity-70 mix-blend-multiply dark:opacity-80">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(238,236,232,0.7) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(45deg, rgba(255,255,255,0.08) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.08) 75%), linear-gradient(45deg, rgba(255,255,255,0.08) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.08) 75%)',
            backgroundPosition: '0 0, 12px 12px',
            backgroundSize: '24px 24px',
          }}
        />
      </div>
      <div className="absolute inset-0 z-[1] opacity-30 mix-blend-screen dark:opacity-20">
        <div className="radial-mask pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_60%)] dark:bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_60%)]" />
      </div>
      {/* SVG Animation with Parallax */}
      <HeroAnimation containerRef={sectionRef} />
      <div className="container-default relative z-[2] flex flex-col items-center justify-center gap-8 py-24 pt-32 text-center sm:py-28 sm:pt-40 md:py-32 md:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-3xl space-y-4 px-2 sm:px-0 md:max-w-4xl"
        >
          <h1 className="text-3xl font-heading font-semibold leading-tight text-primary dark:text-white sm:text-5xl md:text-6xl">
            <span className="block">Crafting Premium Systems That Drive</span>
            <span className="relative mt-3 inline-flex h-14 items-center justify-center overflow-hidden text-[#0F9E99] sm:mt-4 sm:h-16">
              <AnimatePresence mode="wait">
                <motion.span
                  key={animatedWords[wordIndex]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="block text-3xl sm:text-4xl md:text-5xl"
                >
                  {animatedWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg text-secondary dark:text-white/70"
        >
          I create custom web platforms engineered for growth—where design, performance, and business strategy align to maximize conversions and revenue.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6"
        >
          <Link to="contact" smooth duration={600} offset={-80}>
            <Button className="px-7 py-3 text-base sm:px-8 sm:text-lg">Get In Touch Today</Button>
          </Link>
          <div className="flex flex-col gap-1 text-sm text-secondary dark:text-white/70 sm:text-left">
            <span className="font-medium text-primary dark:text-white">
              {personalInfo.name}
            </span>
            <span>{personalInfo.title}</span>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-900/60 sm:h-40" />
      {doodles.map(({ Icon, className, delay }, index) => (
        <motion.div
          key={index}
          className={cn(
            'pointer-events-none absolute text-[#0F9E99]/70 dark:text-[#0F9E99]',
            className,
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.8, delay }}
        >
          <motion.div
            className="rounded-full border border-current/20 p-2.5 backdrop-blur md:p-3"
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 8 + delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon size={24} />
          </motion.div>
        </motion.div>
      ))}
    </section>
  )
}

