'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const experiences = [
  {
    id: 1,
    role: 'Undergraduate Research Assistant',
    company: 'Barocas Lab',
    org: 'University of Minnesota',
    period: 'Sep 2025 — Present',
    type: 'Research',
    tags: ['MATLAB', 'Python', 'NumPy', 'FEM'],
    bullets: [
      'Experimental testing and computational modeling of aortic aneurysm biomechanics in MATLAB and Python',
      'Mechanical testing on aortic tissue with stress-strain data collection; statistical analysis to reveal remodeling patterns',
      'Integrated results into finite element models of aneurysm growth and rupture risk with graduate researchers',
      'Research addresses a condition affecting 3M+ U.S. patients, targeting 15,000+ preventable deaths annually',
    ],
    metric: '15K deaths targeted / year',
  },
  {
    id: 2,
    role: 'Office Assistant',
    company: 'Housing & Residential Life',
    org: 'University of Minnesota',
    period: 'Mar 2025 — Present',
    type: 'Operations',
    tags: ['Operations', 'CMS', 'Logistics'],
    bullets: [
      '1,500+ packages processed per semester; 200+ key checkouts managed monthly with accurate records',
      'Coordinated with Community Advisors on safety protocols and incident response across an 800-person community',
      'Maintained 95%+ resolution rate for student concerns and administrative requests',
    ],
    metric: '95% resolution rate',
  },
  {
    id: 3,
    role: 'EV Sustainability & Technology Intern',
    company: 'Hyundai Motors Inc.',
    org: 'New Delhi, India',
    period: 'Mar 2024 — Aug 2024',
    type: 'Industry',
    tags: ['Data Analysis', 'PowerBI', 'EV Systems'],
    bullets: [
      'Technical analysis on EV energy efficiency and power management, drawing parallels to biomedical device innovation',
      'Led sustainability outreach workshops engaging 10,000+ next-generation vehicle owners across New Delhi',
      'Translated technical EV concepts into consumer-facing presentations — 90%+ positive satisfaction',
    ],
    metric: '10,000+ people engaged',
  },
]

function Card({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const [open, setOpen] = useState(index === 0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="border-b border-white/[0.065] last:border-0"
    >
      <button
        className="w-full text-left py-6 flex items-start gap-6 group"
        onClick={() => setOpen(!open)}
      >
        {/* Timeline dot */}
        <div className="flex flex-col items-center pt-1 flex-shrink-0 hidden sm:flex">
          <div className={`w-2 h-2 rounded-full border transition-colors duration-200 ${open ? 'bg-violet-400 border-violet-400' : 'border-white/20'}`} />
        </div>

        {/* Main row */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[#F4F4F5] font-semibold text-[15px] leading-snug">{exp.role}</p>
              <p className="text-[#71717A] text-sm mt-0.5">
                {exp.company}
                <span className="text-[#3F3F46] mx-1.5">·</span>
                {exp.org}
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="font-mono text-[11px] text-[#3F3F46]">{exp.period}</span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-white/[0.07] text-[#52525B] bg-white/[0.02]">
                {exp.type}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {exp.tags.map(t => (
              <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[#52525B]">
                {t}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-[#3F3F46] group-hover:text-[#71717A] transition-colors flex-shrink-0 mt-1"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="sm:pl-8 pb-6 space-y-5">
              <ul className="space-y-2.5">
                {exp.bullets.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.35 }}
                    className="flex gap-3 text-[13px] text-[#71717A] leading-relaxed"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[#3F3F46] flex-shrink-0" />
                    {b}
                  </motion.li>
                ))}
              </ul>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.07]">
                <div className="w-1 h-1 rounded-full bg-violet-400" />
                <span className="font-mono text-[11px] text-[#71717A]">{exp.metric}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-32 border-b border-white/[0.065]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="label">Experience</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight" style={{ letterSpacing: '-0.03em' }}>
            <span className="text-[#F4F4F5]">Where I've worked.</span>
          </h2>
        </motion.div>

        {/* Timeline list */}
        <div className="sm:pl-8">
          {experiences.map((exp, i) => <Card key={exp.id} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  )
}
