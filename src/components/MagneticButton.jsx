import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'

export function MagneticButton({
  children,
  href,
  type = 'button',
  onClick,
  className = '',
  strength = 0.22,
}) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 260, damping: 20 })
  const y = useSpring(0, { stiffness: 260, damping: 20 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const MotionTag = href ? motion.a : motion.button

  return (
    <MotionTag
      ref={ref}
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
