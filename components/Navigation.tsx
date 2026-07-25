'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'

const links = [
  { label: 'About',      href: '#about',      num: '01' },
  { label: 'Experience', href: '#experience', num: '02' },
  { label: 'Work',       href: '#projects',   num: '03' },
  { label: 'Skills',     href: '#skills',     num: '04' },
  { label: 'Contact',    href: '#contact',    num: '05' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map(l => l.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 150) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setMobileOpen(false)
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-xl border-b border-line py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5"
          >
            <span className="w-7 h-7 rounded-full bg-ink text-bg font-display font-medium text-[13px] flex items-center justify-center leading-none">
              N
            </span>
            <span className="hidden sm:inline font-display text-[15px] font-medium text-ink tracking-tight">
              Navya Kaushik
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <button
                  key={link.label}
                  onClick={() => go(link.href)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 text-[13px] transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-ink-3 hover:text-ink'
                  }`}
                >
                  <span className="mono text-[10px] text-ink-4">{link.num}</span>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-3 right-3 h-px bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`${BASE}/resume.pdf`}
              download
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-bg text-[12px] font-medium hover:bg-accent-2 transition-colors duration-200"
            >
              <Download className="w-3 h-3" />
              Resume
            </a>
          </div>

          <button
            className="md:hidden text-ink-2 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="fixed right-0 top-0 bottom-0 w-72 z-50 bg-bg border-l border-line flex flex-col pt-20 pb-8 px-6 md:hidden"
            >
              <nav className="flex flex-col gap-1">
                {links.map(link => (
                  <button
                    key={link.label}
                    onClick={() => go(link.href)}
                    className="flex items-baseline gap-3 text-left py-3 border-b border-line"
                  >
                    <span className="mono text-[11px] text-ink-4">{link.num}</span>
                    <span className="text-ink text-[18px] font-display">{link.label}</span>
                  </button>
                ))}
              </nav>
              <div className="mt-auto">
                <a href={`${BASE}/resume.pdf`} download
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-ink text-bg text-sm font-medium"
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
