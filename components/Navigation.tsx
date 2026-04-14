'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = links.map(l => l.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setMobileOpen(false)
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px z-[100] origin-left bg-violet-400/60"
        style={{ scaleX: scrollYProgress }}
      />

      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#111117]/80 backdrop-blur-xl border-b border-white/[0.065] py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-sm font-medium text-[#F4F4F5] tracking-wide"
          >
            NK
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((link, i) => {
              const isActive = active === link.href.slice(1)
              return (
                <motion.button
                  key={link.label}
                  onClick={() => go(link.href)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 + 0.2 }}
                  className={`relative px-3.5 py-1.5 text-sm transition-colors duration-200 rounded-md ${
                    isActive ? 'text-[#F4F4F5]' : 'text-[#71717A] hover:text-[#A1A1AA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-bg"
                      className="absolute inset-0 rounded-md bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </motion.button>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/resume.pdf`}
              download
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm text-[#71717A] hover:text-[#F4F4F5] border border-white/[0.08] hover:border-white/[0.14] transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#71717A] hover:text-[#F4F4F5] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="fixed right-0 top-0 bottom-0 w-64 z-50 bg-[#17171f] border-l border-white/[0.065] flex flex-col pt-20 pb-8 px-6"
            >
              <nav className="flex flex-col gap-1">
                {links.map(link => (
                  <button
                    key={link.label}
                    onClick={() => go(link.href)}
                    className="text-left py-2.5 px-3 rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/[0.04] transition-all text-sm font-medium"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
              <div className="mt-auto">
                <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/resume.pdf`} download
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-white/[0.1] text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
