'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const sx = useSpring(x, { damping: 32, stiffness: 500, mass: 0.35 })
  const sy = useSpring(y, { damping: 32, stiffness: 500, mass: 0.35 })
  const dx = useSpring(x, { damping: 60, stiffness: 900, mass: 0.12 })
  const dy = useSpring(y, { damping: 60, stiffness: 900, mass: 0.12 })

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setVisible(true) }
    const onEnter = () => setHovering(true)
    const onLeave = () => setHovering(false)

    window.addEventListener('mousemove', onMove)

    const bind = () => {
      const els = document.querySelectorAll('a, button, [data-cursor]')
      els.forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
      return els
    }
    let els = bind()

    const observer = new MutationObserver(() => {
      els.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      els = bind()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      els.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      observer.disconnect()
    }
  }, [x, y])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          backgroundColor: hovering ? 'rgba(124,92,219,0.18)' : 'rgba(124,92,219,0.10)',
          borderColor: hovering ? 'rgba(124,92,219,0.55)' : 'rgba(124,92,219,0.35)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 380 }}
      >
        <span className="block w-full h-full rounded-full border border-current" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] bg-accent"
        style={{ width: 5, height: 5, x: dx, y: dy, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovering ? 0.5 : 1, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', damping: 80, stiffness: 1000 }}
      />
    </>
  )
}
