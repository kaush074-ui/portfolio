'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Github } from 'lucide-react'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const GITHUB_PROFILE = 'https://github.com/kaush074-ui'

const projects = [
  {
    id: 1,
    title: 'Pediatric Mechanical CPR Device',
    subtitle: 'A dedicated compression device for E-CPR and ECMO in children.',
    long: 'A novel mechanical CPR device designed specifically for pediatric E-CPR and ECMO procedures, addressing the current absence of a dedicated tool for pediatric chest compressions. My contribution spans CAD prototyping, MATLAB-driven simulation of compression consistency, provisional patent filing, feasibility analysis, and commercialization strategy.',
    image: `${BASE}/gen/proj-cpr.png`,
    tag: 'Medical Device',
    period: 'Jun 2026 to Present',
    tags: ['CAD', 'MATLAB', 'FMEA', 'Patent', 'Prototyping'],
    highlights: [
      'Novel pediatric mechanical CPR device for E-CPR and ECMO',
      'Provisional patent application filed',
      'Investor pitches to 5 VC firms',
      'Functional prototype ready for bench testing',
    ],
    github: GITHUB_PROFILE,
  },
  {
    id: 2,
    title: 'AnalyzerAI',
    subtitle: 'AI-powered biomechanical data analysis with rule-based guardrails.',
    long: 'A structured specialist-guide system that automates interpretation of uniaxial, biaxial, peel, and shear tissue testing data. Every statistical output is code-computed via a Python pipeline (pandas, scipy, matplotlib) - computing toe-region modulus, high-strain modulus, peak stress, and cycle-to-cycle relaxation. Purpose-built for ATAA research.',
    image: `${BASE}/gen/proj-analyzer.png`,
    tag: 'AI · Biomechanics',
    period: 'Jun 2026 - Present',
    tags: ['Python', 'pandas', 'scipy', 'matplotlib', 'ATAA'],
    highlights: [
      'Intake interview flow with anomaly detection',
      'Rule-based guardrails: all stats code-computed, never estimated',
      'Stress-strain pipeline computes modulus, peak stress, relaxation',
      'ATAA specialist knowledge base w/ UTS baselines & artifact signatures',
    ],
    github: GITHUB_PROFILE,
  },
  {
    id: 3,
    title: 'Aortic Aneurysm FEM Modeling',
    subtitle: 'Finite element models of aneurysm biomechanics for rupture-risk assessment.',
    long: 'Contribution to the Barocas Lab research program on aortic aneurysm rupture risk. Runs mechanical characterization on ex vivo aortic specimens and integrates the resulting stress-strain data into finite element models that predict wall stress, growth, and rupture susceptibility.',
    image: `${BASE}/gen/proj-fem.png`,
    tag: 'Research · FEM',
    period: 'Sep 2025 - Present',
    tags: ['MATLAB', 'Python', 'NumPy', 'FEM', 'Biomechanics'],
    highlights: [
      'Uniaxial tensile testing on ex vivo aortic tissue',
      'Stress-strain analysis with statistical remodeling patterns',
      'Integration into predictive FEM simulations',
    ],
    github: GITHUB_PROFILE,
  },
  {
    id: 4,
    title: 'Heart Rate & Stress Study',
    subtitle: 'Physiological stress response of students under academic conditions.',
    long: 'An independent study collecting heart-rate data from student volunteers under stress conditions (exams, presentations). Includes an AI model that accepts live heart-rate scores and returns instant stress-level analysis.',
    image: `${BASE}/gen/proj-heart.png`,
    tag: 'Independent Study',
    period: 'Mar - May 2025',
    tags: ['Python', 'Signal Processing', 'ECG', 'AI Model'],
    highlights: [
      'Custom HR data collection under academic stressors',
      'Live-input AI model for real-time stress-level analysis',
    ],
    github: GITHUB_PROFILE,
  },
]

function Modal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.97, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="relative max-w-3xl w-full max-h-[92vh] overflow-y-auto bg-bg rounded-[24px] border border-line shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-bg/90 border border-line flex items-center justify-center text-ink hover:bg-ink hover:text-bg transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-8 md:p-10">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="chip chip-accent">{project.tag}</span>
            <span className="mono text-[11px] text-ink-3">{project.period}</span>
          </div>
          <h3 className="font-display text-[32px] md:text-[40px] font-semibold leading-[1.1] text-ink mb-5 tracking-tight">
            {project.title}
          </h3>
          <p className="text-[17px] text-ink-2 leading-[1.65] mb-8 font-normal">
            {project.long}
          </p>

          <p className="eyebrow mb-4">Highlights</p>
          <ul className="space-y-3 mb-8">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-[15.5px] text-ink-2 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-6 border-t border-line mb-8">
            {project.tags.map(t => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-ink text-bg text-[13.5px] font-semibold hover:bg-accent-2 transition-colors"
          >
            <Github className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Tile({ project, index, wide }: { project: typeof projects[0]; index: number; wide: boolean }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => (project as any).onOpen()}
      data-cursor
      className="group relative text-left rounded-[20px] overflow-hidden bg-bg-2 border border-line hover:border-line-strong transition-all duration-300 w-full"
    >
      <div className={`relative overflow-hidden ${wide ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="chip chip-accent bg-bg/95 backdrop-blur-sm">{project.tag}</span>
        </div>
        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span
            role="link"
            aria-label="View on GitHub"
            onClick={(e) => {
              e.stopPropagation()
              window.open(project.github, '_blank', 'noopener,noreferrer')
            }}
            className="w-10 h-10 rounded-full bg-ink text-bg flex items-center justify-center hover:bg-accent-2 transition-colors"
          >
            <Github className="w-4 h-4" />
          </span>
          <span className="w-10 h-10 rounded-full bg-bg/95 backdrop-blur-sm border border-line flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 text-ink" />
          </span>
        </div>
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="mono text-[11.5px] font-semibold text-ink-2 uppercase tracking-wider">{project.period}</span>
        </div>
        <h3 className="font-display text-[24px] md:text-[30px] font-semibold leading-[1.15] text-ink mb-3 tracking-tight group-hover:text-accent-2 transition-colors">
          {project.title}
        </h3>
        <p className="text-[15.5px] text-ink-2 leading-[1.6] mb-6 font-normal">
          {project.subtitle}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map(t => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </motion.button>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [selected, setSelected] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="relative py-32 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="eyebrow">03 - Selected Work</span>
            <div className="flex-1 h-px bg-line" />
          </div>
          <h2 className="h-section max-w-4xl">
            Five projects spanning{' '}
            <span className="italic font-light text-accent-2">medical devices, biomechanics, and applied AI</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {projects.map((p, i) => (
            <div key={p.id}>
              <Tile project={{ ...p, onOpen: () => setSelected(p) } as any} index={i} wide={false} />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
