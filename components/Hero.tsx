'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Circle } from 'lucide-react'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}

const stats = [
  { n: '20K+', label: 'pediatric cardiac\narrest cases / yr' },
  { n: '3M+',  label: 'americans w/ aortic\naneurysm' },
  { n: '15K',  label: 'deaths / yr targeted\nby research' },
  { n: '5',    label: 'venture capital\nfirms pitched' },
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-bg"
    >
      {/* Full-bleed hero image */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src={`${BASE}/gen/hero-bg.png`}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Light wash to preserve legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg/85 via-bg/50 to-bg/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/70" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 min-h-screen flex flex-col justify-center max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-24"
      >
        <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-12 xl:gap-20 items-end">

          {/* Left */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            <motion.div variants={item} className="flex items-center gap-3 mb-8">
              <div className="w-6 h-px bg-accent" />
              <span className="eyebrow text-accent-2">00 - Portfolio · 2026</span>
            </motion.div>

            <motion.h1 variants={item} className="display mb-8">
              Navya
              <br />
              <span className="italic font-light">Kaushik.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-[20px] md:text-[23px] leading-[1.5] text-ink-2 font-normal mb-10"
            >
              Biomedical engineer building the future of{' '}
              <span className="text-ink font-medium italic font-display">pediatric cardiac care</span>
              {' '}- designing devices, modeling tissue, and translating research into impact.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-16">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-bg text-[14px] font-semibold hover:bg-accent-2 transition-colors duration-200"
              >
                View Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 rounded-full border border-line-strong text-ink text-[14px] font-semibold hover:bg-ink hover:text-bg transition-colors duration-200"
              >
                Get in Touch
              </button>
            </motion.div>

            {/* Stats - 4 columns */}
            <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 max-w-2xl">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col gap-2 border-l-2 border-line-strong pl-4">
                  <span className="font-display text-[36px] md:text-[42px] font-semibold tracking-tight leading-none text-ink">
                    {s.n}
                  </span>
                  <span className="eyebrow whitespace-pre-line leading-[1.4] text-[11px]">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - floating frosted cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col gap-4"
          >
            <div className="card-glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="eyebrow">Current Research</span>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-accent"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="mono text-[11px] font-semibold text-accent-2 tracking-wider uppercase">Active</span>
                </div>
              </div>
              <p className="font-display text-[19px] leading-snug text-ink font-semibold mb-2">
                Pediatric Mechanical CPR
              </p>
              <p className="text-[14px] text-ink-2 leading-relaxed mb-4">
                Bakken Medical Device Center - a novel chest compression device for E-CPR & ECMO procedures.
              </p>
              <div className="rule mb-3" />
              <div className="flex flex-wrap gap-1.5">
                {['CAD', 'MATLAB', 'FMEA', 'Patent'].map(t => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>

            <div className="card-glass rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent-soft border border-accent/25 flex items-center justify-center flex-shrink-0">
                <Circle className="w-3 h-3 fill-accent text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-ink text-[14.5px] font-semibold mb-1">Available for Winter 2026 &amp; Summer 2027</p>
                <p className="text-ink-2 text-[13px] leading-relaxed">
                  Seeking biomedical R&D, med-device, or health-tech internships.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 left-6 md:left-10"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8 bg-gradient-to-b from-ink-4 to-transparent"
            />
            <span className="eyebrow text-[10px]">Scroll</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
