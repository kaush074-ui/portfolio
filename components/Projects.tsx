'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, Activity, Brain, Database, BarChart3, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Heart Rate & Stress Study',
    short: 'Biometric analysis of student physiological stress response under academic conditions.',
    long: 'A data-driven investigation into physiological stress responses among university students. Collected and analyzed heart rate variability (HRV) data from volunteers during high-stress academic events including exams and presentations. Applied signal processing techniques and statistical models to identify meaningful patterns in autonomic nervous system response.',
    icon: Activity,
    tags: ['Python', 'NumPy', 'Signal Processing', 'ECG', 'Statistical Analysis'],
    period: 'Mar 2024 — Aug 2024',
    type: 'Research',
    highlights: [
      'Designed custom data collection protocol for stress biomarker capture',
      'Applied ECG signal processing to isolate HRV features',
      'Built statistical models correlating academic stressors with physiological response',
    ],
  },
  {
    id: 2,
    title: 'Aortic Aneurysm FEM Modeling',
    short: 'Finite element models of aneurysm growth to predict rupture risk in 3M+ patients.',
    long: 'As part of the Barocas Lab, contributed to building finite element models that simulate mechanical behavior of aortic tissue under pathological conditions. Integrated experimentally collected stress-strain data from real aortic tissue samples with computational frameworks to improve rupture-risk prediction.',
    icon: Brain,
    tags: ['MATLAB', 'Python', 'FEM', 'Biomechanics', 'NumPy'],
    period: 'Sep 2025 — Present',
    type: 'Research',
    highlights: [
      'Mechanical testing on cadaveric aortic tissue specimens',
      'Stress-strain curve analysis with multi-protocol MATLAB pipelines',
      'Collaborative integration with graduate-level FEM simulation teams',
    ],
  },
  {
    id: 3,
    title: 'EV Energy Efficiency Analysis',
    short: 'Technical analysis of EV power management for Hyundai\'s India market strategy.',
    long: 'Led a technical deep-dive into energy efficiency parameters across EV models in Hyundai\'s lineup. Drew parallels between power optimization strategies in EVs and analogous challenges in biomedical device design. Produced consumer-facing presentations engaging 10,000+ attendees.',
    icon: Database,
    tags: ['Data Analysis', 'PowerBI', 'Python', 'Sustainability', 'EV Systems'],
    period: 'Mar 2024 — Aug 2024',
    type: 'Industry',
    highlights: [
      'Analyzed energy efficiency across 8+ EV models in Hyundai\'s portfolio',
      'Built PowerBI dashboards for real-time fleet performance tracking',
      'Led 10+ workshops reaching 10,000+ prospective EV owners',
    ],
  },
  {
    id: 4,
    title: 'Residential Operations Tracking',
    short: 'Logistics system supporting 800+ students across package and key management.',
    long: 'Designed and maintained tracking systems for package logistics and key management across a residential hall community. Applied data organization principles to improve operational throughput, maintaining a 95%+ resolution rate for student concerns.',
    icon: BarChart3,
    tags: ['Operations', 'Data Tracking', 'CMS', 'Process Design'],
    period: 'Mar 2025 — Present',
    type: 'Operations',
    highlights: [
      '1,500+ packages processed per semester with zero loss record',
      '200+ key checkouts managed monthly with digital audit trail',
      '95%+ resolution rate across all student requests',
    ],
  },
]

function Modal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  const Icon = project.icon
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
        className="relative max-w-lg w-full bg-[#17171f] border border-white/[0.1] rounded-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-7">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
                <Icon className="w-4.5 h-4.5 text-[#71717A]" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#3F3F46] mb-1">{project.type} · {project.period}</p>
                <h3 className="text-[#F4F4F5] font-bold text-lg leading-snug">{project.title}</h3>
              </div>
            </div>
            <button onClick={onClose} className="text-[#3F3F46] hover:text-[#71717A] transition-colors p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="rule mb-5" />

          <p className="text-[#71717A] text-[14px] leading-relaxed mb-6">{project.long}</p>

          <p className="label mb-3">Key Contributions</p>
          <ul className="space-y-2 mb-6">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-[13px] text-[#71717A]">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-[#3F3F46] flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map(t => (
              <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded border border-white/[0.07] text-[#52525B] bg-white/[0.02]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [selected, setSelected] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="relative py-32 border-b border-white/[0.065]">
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
            <span className="label">Projects</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight" style={{ letterSpacing: '-0.03em' }}>
            <span className="text-[#F4F4F5]">Work that matters.</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-px bg-white/[0.065] rounded-2xl overflow-hidden border border-white/[0.065]">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.button
                key={project.id}
                onClick={() => setSelected(project)}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className="group text-left p-7 bg-[#111117] hover:bg-[#17171f] transition-colors duration-200 relative"
                data-cursor
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#52525B] group-hover:text-[#A78BFA] transition-colors duration-200" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#3F3F46]">{project.type}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#3F3F46] group-hover:text-[#71717A] transition-colors -translate-y-px group-hover:translate-x-px group-hover:-translate-y-0.5 duration-200" />
                  </div>
                </div>

                <p className="text-[#F4F4F5] font-semibold text-[15px] mb-2 leading-snug">{project.title}</p>
                <p className="text-[#52525B] text-[13px] leading-relaxed mb-5">{project.short}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map(t => (
                    <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.06] text-[#3F3F46]">
                      {t}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.06] text-[#3F3F46]">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
