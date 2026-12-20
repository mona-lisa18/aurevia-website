import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 10,
  glareColor = 'rgba(240, 201, 125, 0.2)',
  scale = 1.015,
}) {
  const ref = useRef(null)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)
  const isHovered = useMotionValue(0)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 })
  const springScale = useSpring(1, { stiffness: 260, damping: 24 })
  const glareOpacity = useSpring(isHovered, { stiffness: 200, damping: 25 })

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${glareColor}, transparent 68%)`

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    glareX.set(px * 100)
    glareY.set(py * 100)
    rawRotateY.set((px - 0.5) * 2 * maxTilt)
    rawRotateX.set(-(py - 0.5) * 2 * maxTilt)
    springScale.set(scale)
    isHovered.set(1)
  }

  const handleLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    springScale.set(1)
    isHovered.set(0)
  }

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          scale: springScale,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: glareOpacity,
            background: glareBg,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
        />
      </motion.div>
    </div>
  )
}

export function DepthLayer({ children, z = 28, className = '' }) {
  return (
    <div style={{ transform: `translateZ(${z}px)` }} className={className}>
      {children}
    </div>
  )
}
