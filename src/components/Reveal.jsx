import { motion } from 'framer-motion'

const presets = {
  'fade-up': { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  'fade-down': { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 } },
  'fade-left': { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } },
  'fade-right': { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } },
  'fade': { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  'scale': { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } },
  'scale-up': { hidden: { opacity: 0, scale: 0.85, y: 30 }, visible: { opacity: 1, scale: 1, y: 0 } },
}

export default function Reveal({
  children,
  preset = 'fade-up',
  delay = 0,
  duration = 0.6,
  once = true,
  amount = 0.2,
  className,
  style,
}) {
  const variants = presets[preset] || presets['fade-up']

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
