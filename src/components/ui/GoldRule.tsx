import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

type GoldRuleProps = {
  className?: string
  delay?: number
}

export function GoldRule({ className, delay = 0 }: GoldRuleProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        'block h-px origin-left bg-gradient-to-r from-gold/0 via-gold to-gold/0',
        className,
      )}
      initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
      whileInView={reduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}
