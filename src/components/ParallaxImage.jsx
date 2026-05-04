import { useEffect, useRef } from 'react'
import Reveal from './Reveal'

export default function ParallaxImage({
  src,
  alt = '',
  height = '500px',
  overlay = 'rgba(0,0,0,0.5)',
  children,
  className,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // iOS Safari doesn't support background-attachment:fixed — use JS parallax instead
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (isMobile) return

    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const offset = rect.top * 0.35
      el.style.backgroundPosition = `center calc(50% + ${offset}px)`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Reveal preset="fade" duration={0.8}>
      <div
        ref={ref}
        className={className}
        style={{
          width: '100%',
          height,
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
        role="img"
        aria-label={alt}
      >
        <div style={{ position: 'absolute', inset: 0, background: overlay }} />
        {children && (
          <div style={{ position: 'absolute', inset: 0 }}>
            {children}
          </div>
        )}
      </div>
    </Reveal>
  )
}
