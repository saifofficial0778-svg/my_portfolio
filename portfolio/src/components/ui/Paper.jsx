import { motion, useReducedMotion } from 'framer-motion'

// A paper settles into place once, without tracking the rest of the scroll.
export default function Paper({ children, className, angle = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 18, opacity: 0, rotate: angle * 1.8 }}
      whileInView={{ y: 0, opacity: 1, rotate: angle }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, ease: [0.2, 0.77, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}
