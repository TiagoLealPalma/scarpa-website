import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function CountUp({ end, suffix = '', prefix = '', duration = 2, className }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(`${prefix}0${suffix}`)

  useEffect(() => {
    if (!isInView) return

    const numericEnd = parseFloat(end.toString().replace(/[^0-9.]/g, ''))
    const isDecimal = end.toString().includes('.')
    const steps = 60
    const stepDuration = (duration * 1000) / steps
    let current = 0

    const timer = setInterval(() => {
      current++
      const progress = current / steps
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const value = eased * numericEnd

      if (isDecimal) {
        setDisplay(`${prefix}${value.toFixed(1)}${suffix}`)
      } else {
        setDisplay(`${prefix}${Math.round(value)}${suffix}`)
      }

      if (current >= steps) {
        clearInterval(timer)
        setDisplay(`${prefix}${end}${suffix}`)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isInView, end, suffix, prefix, duration])

  return <span ref={ref} className={className}>{display}</span>
}
