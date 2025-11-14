import { motion, useScroll, useTransform } from 'framer-motion'
import { type RefObject, useRef } from 'react'

export interface HeroAnimationProps {
  containerRef?: RefObject<HTMLElement | null>
}

export const HeroAnimation = ({ containerRef }: HeroAnimationProps = {}) => {
  const internalRef = useRef<HTMLDivElement>(null)
  const targetRef = containerRef ? containerRef : internalRef
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  })
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 80])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6])
  
  // Create particle transforms
  const particleTransforms = Array.from({ length: 15 }, (_, i) =>
    useTransform(scrollYProgress, [0, 1], [0, (i % 3) * 30 + 30])
  )

  return (
    <div ref={internalRef} className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
      <motion.svg
        style={{ opacity }}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F9E99" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0F9E99" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F9E99" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0F9E99" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated Circles */}
        <motion.g style={{ y: y1 }}>
          <circle
            cx="200"
            cy="200"
            r="80"
            fill="url(#gradient1)"
            filter="url(#glow)"
          >
          <animate
            attributeName="r"
            values="80;100;80"
            dur="8s"
            repeatCount="indefinite"
          />
            <animate
              attributeName="opacity"
              values="0.3;0.5;0.3"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
        </motion.g>

        <motion.g style={{ y: y2 }}>
          <circle
            cx="1600"
            cy="400"
            r="120"
            fill="url(#gradient2)"
            filter="url(#glow)"
          >
          <animate
            attributeName="r"
            values="120;140;120"
            dur="10s"
            repeatCount="indefinite"
          />
            <animate
              attributeName="opacity"
              values="0.2;0.4;0.2"
              dur="7s"
              repeatCount="indefinite"
            />
          </circle>
        </motion.g>

        <motion.g style={{ y: y3 }}>
          <circle
            cx="900"
            cy="800"
            r="100"
            fill="url(#gradient1)"
            filter="url(#glow)"
          >
          <animate
            attributeName="r"
            values="100;120;100"
            dur="9s"
            repeatCount="indefinite"
          />
            <animate
              attributeName="opacity"
              values="0.25;0.45;0.25"
              dur="8s"
              repeatCount="indefinite"
            />
          </circle>
        </motion.g>

        {/* Animated Paths */}
        <motion.g style={{ y: y1 }}>
          <path
            d="M 0,300 Q 480,200 960,300 T 1920,300"
            stroke="#0F9E99"
            strokeWidth="2"
            fill="none"
            opacity="0.2"
            filter="url(#glow)"
          >
          <animate
            attributeName="d"
            values="M 0,300 Q 480,200 960,300 T 1920,300;M 0,350 Q 480,250 960,350 T 1920,350;M 0,300 Q 480,200 960,300 T 1920,300"
            dur="12s"
            repeatCount="indefinite"
          />
          </path>
        </motion.g>

        <motion.g style={{ y: y2 }}>
          <path
            d="M 0,600 Q 640,500 1280,600 T 1920,600"
            stroke="#0F9E99"
            strokeWidth="2"
            fill="none"
            opacity="0.15"
            filter="url(#glow)"
          >
          <animate
            attributeName="d"
            values="M 0,600 Q 640,500 1280,600 T 1920,600;M 0,650 Q 640,550 1280,650 T 1920,650;M 0,600 Q 640,500 1280,600 T 1920,600"
            dur="15s"
            repeatCount="indefinite"
          />
          </path>
        </motion.g>

        {/* Floating Particles */}
        {particleTransforms.map((particleY, i) => (
          <motion.g key={i} style={{ y: particleY }}>
            <circle
              cx={`${(i * 137) % 1920}`}
              cy={`${(i * 73) % 1080}`}
              r="3"
              fill="#0F9E99"
              opacity="0.4"
            >
            <animate
              attributeName="cy"
              values={`${(i * 73) % 1080};${((i * 73) % 1080) - 50};${(i * 73) % 1080}`}
              dur={`${5 + (i % 3)}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;0.8;0.4"
              dur={`${3 + (i % 2)}s`}
              repeatCount="indefinite"
            />
            </circle>
          </motion.g>
        ))}
      </motion.svg>
    </div>
  )
}

