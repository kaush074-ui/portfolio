'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [visible, setVisible] = useState(false)

  const sx = useSpring(x, { damping: 30, stiffness: 500, mass: 0.4 })
  const sy = useSpring(y, { damping: 30, stiffness: 500, mass: 0.4 })
  const dx = useSpring(x, { damping: 60, stiffness: 900, mass: 0.15 })
  const dy = useSpring(y, { damping: 60, stiffness: 900, mass: 0.15 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setVisible(true) }
    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)
    const onEnter = () => setHovering(true)
    const onLeave = () => setHovering(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const els = document.querySelectorAll('a, button, [data-cursor]')
    els.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      els.forEach(el => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave) })
    }
  }, [x, y])

  return (
    <>
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] border"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 40 : clicking ? 18 : 28,
          height: hovering ? 40 : clicking ? 18 : 28,
          borderColor: hovering ? 'rgba(167,139,250,0.8)' : 'rgba(255,255,255,0.45)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 380 }}
      />
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] bg-violet-400"
        style={{ width: 4, height: 4, x: dx, y: dy, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicking ? 0.4 : 1, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', damping: 80, stiffness: 1000 }}
      />
    </>
  )
}
