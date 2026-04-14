'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

// Easter egg: Konami code
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

export default function Footer() {
  const [konamiIdx, setKonamiIdx] = useState(0)
  const [easterEgg, setEasterEgg] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === KONAMI[konamiIdx]) {
        const next = konamiIdx + 1
        if (next === KONAMI.length) {
          setEasterEgg(true)
          setKonamiIdx(0)
          setTimeout(() => setEasterEgg(false), 5000)
        } else {
          setKonamiIdx(next)
        }
      } else {
        setKonamiIdx(0)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [konamiIdx])

  return (
    <>
      {/* Easter egg overlay */}
      {easterEgg && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none"
        >
          <div className="text-center glass-strong border border-indigo-500/30 rounded-3xl p-12 max-w-md mx-auto">
            <div className="text-6xl mb-4">🧬</div>
            <h3 className="text-2xl font-black gradient-text-accent mb-2">You found it!</h3>
            <p className="text-zinc-400 text-sm">
              Konami code unlocked. Navya believes the best engineers are endlessly curious — just like you.
            </p>
            <p className="text-zinc-600 text-xs mt-4">
              "Science is not a collection of facts, it's a way of thinking." — Carl Sagan
            </p>
          </div>
        </motion.div>
      )}

      <footer className="relative border-t border-white/[0.05] py-10 overflow-hidden">
        {/* Subtle gradient top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Logo + Name */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold">
                NK
              </div>
              <span className="text-zinc-500 text-sm font-medium">Navya Kaushik</span>
            </div>

            {/* Center */}
            <p className="text-zinc-700 text-xs flex items-center gap-1.5">
              Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> and lots of MATLAB
            </p>

            {/* Right */}
            <p className="text-zinc-700 text-xs">
              © {new Date().getFullYear()} · All rights reserved
            </p>
          </div>

          {/* Easter egg hint */}
          <p className="text-center text-zinc-800 text-[10px] mt-6 select-none">
            ↑ ↑ ↓ ↓ ← → ← → B A
          </p>
        </div>
      </footer>
    </>
  )
}
