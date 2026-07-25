'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wrench, Cpu, Terminal } from 'lucide-react'

const categories = [
  {
    label: 'Engineering & Design',
    icon: Wrench,
    caption: 'From concept to functional prototype.',
    skills: [
      'CAD Software',
      'Prototyping & Validation',
      'Medical Device Design',
      'Human-Centered Design',
      'Risk Analysis (FMEA)',
      'Patent Research',
    ],
  },
  {
    label: 'Data & AI',
    icon: Cpu,
    caption: 'Turning raw signal into insight.',
    skills: [
      'Python',
      'MATLAB',
      'R',
      'NumPy',
      'Machine Learning',
      'Neural Networks',
      'Biomedical AI',
      'Signal Processing (ECG/EEG)',
    ],
  },
  {
    label: 'Tools',
    icon: Terminal,
    caption: 'The stack that ships the work.',
    skills: [
      'PowerBI',
      'Docker',
      'Git',
      'MySQL',
      'Photoshop',
      'Raspberry Pi',
      'Matplotlib',
    ],
  },
]

function Column({ cat, index }: { cat: typeof categories[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = cat.icon
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="card-solid rounded-[20px] p-8 flex flex-col"
    >
      <div className="w-12 h-12 rounded-2xl bg-accent-soft border border-accent/25 flex items-center justify-center mb-6">
        <Icon className="w-5 h-5 text-accent-2" />
      </div>
      <p className="eyebrow mb-3">{`0${index + 1}`} - {cat.label}</p>
      <p className="font-display text-[24px] md:text-[26px] font-semibold leading-tight text-ink mb-7">
        {cat.caption}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {cat.skills.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1 + 0.25 + i * 0.03, duration: 0.4 }}
            className="chip"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="relative py-32 md:py-40 border-t border-line bg-bg-2/40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="eyebrow">04 - Skills</span>
            <div className="flex-1 h-px bg-line" />
          </div>
          <h2 className="h-section max-w-3xl">
            A toolkit built across{' '}
            <span className="italic font-light">the lab bench, the terminal, and the design studio</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {categories.map((c, i) => <Column key={c.label} cat={c} index={i} />)}
        </div>
      </div>
    </section>
  )
}
