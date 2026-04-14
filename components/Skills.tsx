'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Wrench, FlaskConical, BarChart3 } from 'lucide-react'

const categories = [
  {
    label: 'Programming',
    icon: Code2,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'MATLAB', level: 88 },
      { name: 'NumPy / Matplotlib', level: 85 },
      { name: 'R', level: 72 },
    ],
  },
  {
    label: 'Tools & Platforms',
    icon: Wrench,
    skills: [
      { name: 'PowerBI', level: 80 },
      { name: 'Git', level: 78 },
      { name: 'Docker', level: 65 },
      { name: 'Raspberry Pi', level: 70 },
    ],
  },
  {
    label: 'Lab & Engineering',
    icon: FlaskConical,
    skills: [
      { name: 'Mechanical Testing', level: 88 },
      { name: 'Pipetting & Sterile Technique', level: 82 },
      { name: 'Signal Processing (ECG/EEG)', level: 75 },
      { name: 'Prototyping', level: 72 },
    ],
  },
  {
    label: 'Data Science',
    icon: BarChart3,
    skills: [
      { name: 'Statistical Analysis', level: 90 },
      { name: 'Data Visualization', level: 88 },
      { name: 'FEM Modeling', level: 78 },
      { name: 'Microsoft / Google Suite', level: 92 },
    ],
  },
]

const allSkills = [
  'Python', 'MATLAB', 'NumPy', 'R', 'PowerBI', 'Git', 'Docker',
  'Signal Processing', 'ECG', 'FEM Modeling', 'Statistical Analysis',
  'Matplotlib', 'Raspberry Pi', 'Prototyping', 'Sterile Technique', 'Data Viz',
]

function Bar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[13px] text-[#71717A] group-hover:text-[#A1A1AA] transition-colors">{name}</span>
        <motion.span
          className="font-mono text-[11px] text-[#3F3F46]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-px bg-white/[0.06] relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-white/25"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
        />
        {/* Accent dot at tip */}
        <motion.div
          className="absolute top-0 bottom-0 w-px bg-violet-400"
          initial={{ left: 0 }}
          animate={inView ? { left: `${level}%` } : { left: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="relative py-32 border-b border-white/[0.065]">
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
            <span className="label">Skills</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight" style={{ letterSpacing: '-0.03em' }}>
            <span className="text-[#F4F4F5]">The full stack.</span>
          </h2>
        </motion.div>

        {/* 2×2 category grid */}
        <div className="grid sm:grid-cols-2 gap-12 mb-20">
          {categories.map((cat, ci) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: ci * 0.08, duration: 0.6 }}
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <Icon className="w-3.5 h-3.5 text-[#52525B]" />
                  <span className="label">{cat.label}</span>
                </div>
                <div className="space-y-5">
                  {cat.skills.map((s, si) => (
                    <Bar key={s.name} name={s.name} level={s.level} delay={ci * 0.08 + si * 0.06 + 0.15} />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#111117] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#111117] to-transparent z-10" />
          <div className="flex gap-3 animate-marquee w-max">
            {[...allSkills, ...allSkills].map((s, i) => (
              <span
                key={i}
                className="font-mono text-[11px] px-3.5 py-1.5 rounded-full border border-white/[0.065] text-[#3F3F46] whitespace-nowrap flex-shrink-0 hover:border-violet-400/30 hover:text-[#71717A] transition-colors"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
