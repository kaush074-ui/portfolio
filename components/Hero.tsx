'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#111117' }}
    >
      {/* Grain */}
      <div className="grain pointer-events-none" />

      {/* Very subtle top vignette — the ONLY background treatment */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Horizontal rule across full width */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.065]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6"
      >
        <div className="grid lg:grid-cols-[1fr_380px] gap-16 items-center min-h-[calc(100vh-80px)] py-32">

          {/* LEFT — Main content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            {/* Label */}
            <motion.div variants={item} className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span className="label">Biomedical Engineering · University of Minnesota · Class of 2028</span>
            </motion.div>

            {/* Name — THE hero moment */}
            <motion.h1 variants={item} className="display mb-8">
              Navya<br />Kaushik.
            </motion.h1>

            {/* Rule */}
            <motion.div variants={item} className="rule mb-8 w-16" />

            {/* Tagline */}
            <motion.p
              variants={item}
              className="text-[#A1A1AA] text-xl font-light leading-relaxed max-w-lg mb-10"
              style={{ letterSpacing: '-0.01em' }}
            >
              Engineering at the intersection of{' '}
              <span className="text-[#F4F4F5] font-normal">biology,</span>{' '}
              <span className="text-[#F4F4F5] font-normal">data,</span>{' '}
              and{' '}
              <span className="text-[#F4F4F5] font-normal">human impact.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-16">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F4F4F5] text-[#111117] text-sm font-semibold hover:bg-white transition-colors duration-200"
              >
                View Work
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium text-[#71717A] hover:text-[#F4F4F5] transition-colors duration-200 link-hover"
              >
                Get in touch
              </button>

              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/resume.pdf`}
                download
                className="text-sm font-medium text-[#71717A] hover:text-[#F4F4F5] transition-colors duration-200 link-hover"
              >
                Download CV
              </a>
            </motion.div>

            {/* Stats — clean, no gradients */}
            <motion.div variants={item} className="flex items-center gap-8">
              {[
                { n: '3M+',  label: 'patients\nimpacted' },
                { n: '15K',  label: 'deaths\ntargeted' },
                { n: '10K+', label: 'people\nengaged' },
              ].map((s, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-2xl font-bold text-[#F4F4F5] tracking-tight" style={{ letterSpacing: '-0.03em' }}>
                    {s.n}
                  </span>
                  <span className="label whitespace-pre-line leading-snug">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Current work card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col gap-4"
          >
            {/* Current research card */}
            <div className="surface rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="label">Current Research</span>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="label text-[10px]">Active</span>
                </div>
              </div>

              <div>
                <p className="text-[#F4F4F5] font-semibold text-sm leading-snug mb-1">
                  Aortic Aneurysm Biomechanics
                </p>
                <p className="text-[#71717A] text-xs leading-relaxed">
                  Finite element modeling of soft-tissue mechanics to predict rupture risk in aortic aneurysms.
                </p>
              </div>

              <div className="rule" />

              <div className="flex flex-wrap gap-1.5">
                {['MATLAB', 'Python', 'FEM', 'NumPy'].map(t => (
                  <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-[#52525B]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Mini availability card */}
            <div className="surface rounded-2xl p-5 flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-violet-400" />
              </div>
              <div>
                <p className="text-[#F4F4F5] text-sm font-medium mb-0.5">Open to Internships</p>
                <p className="text-[#71717A] text-xs">Seeking Summer 2026 roles in biomedical research, health tech, or data science.</p>
              </div>
            </div>

            {/* Hyundai stat */}
            <div className="surface rounded-2xl p-5">
              <p className="label mb-3">Industry Impact</p>
              <p className="text-[#F4F4F5] text-2xl font-bold tracking-tight mb-1">10,000+</p>
              <p className="text-[#71717A] text-xs">EV workshop attendees reached as Sustainability Intern at Hyundai Motors</p>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-6"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
