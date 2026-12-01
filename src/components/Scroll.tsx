import { useRef, type ReactNode } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'

const EASE = [0.23, 1, 0.32, 1] as const

/** Thin accent bar at the top that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

/** Fades + lifts children when they enter the viewport. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Hero name drifts up and fades as you scroll past it. */
export function HeroTitle({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.15])
  return (
    <motion.h1 ref={ref} style={{ y, opacity }}>
      {children}
    </motion.h1>
  )
}

/**
 * Sticky stacking card: each project pins under the nav, and shrinks/dims
 * slightly as the next card slides over it.
 */
export function StackCard({
  children,
  index,
  total,
  progress,
}: {
  children: ReactNode
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const start = index / total
  const target = 1 - (total - index - 1) * 0.04
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : target])
  const opacity = useTransform(progress, [start, start + 1 / total, 1], [1, 1, reduce || index === total - 1 ? 1 : 0.55])
  return (
    <div className="stack-slot" style={{ top: `calc(72px + ${index * 20}px)` }}>
      <motion.article className="stack-card" style={{ scale, opacity }}>
        {children}
      </motion.article>
    </div>
  )
}

export function useStackProgress() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return { ref, progress: scrollYProgress }
}

/** Big words that slide sideways as the section scrolls through. */
export function Marquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['5%', '-35%'])
  return (
    <div ref={ref} className="marquee" aria-hidden="true">
      <motion.p style={{ x }}>{text}</motion.p>
    </div>
  )
}
