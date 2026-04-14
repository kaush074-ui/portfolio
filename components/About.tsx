'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, MapPin, Microscope, BarChart3, FlaskConical, Zap } from 'lucide-react'
import Image from 'next/image'

const interests = [
  { icon: Microscope,   label: 'Cardiovascular Biomechanics' },
  { icon: BarChart3,    label: 'Biomedical Data Analysis' },
  { icon: FlaskConical, label: 'Soft Tissue Mechanics' },
  { icon: Zap,          label: 'Healthcare at Scale' },
]

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 border-b border-white/[0.065]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <Reveal>
          <div className="flex items-center gap-3 mb-20">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="label">About</span>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left — Bio */}
          <div className="space-y-10">
            <Reveal delay={0.05}>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]" style={{ letterSpacing: '-0.03em' }}>
                <span className="text-[#F4F4F5]">Building bridges</span>
                <br />
                <span className="text-[#52525B]">between science and scale.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 text-[#71717A] leading-relaxed text-[15px]">
                <p>
                  I am a Biomedical Engineering student at the University of Minnesota driven by one question:{' '}
                  <span className="text-[#A1A1AA]">how do we use engineering to make healthcare more human?</span>
                </p>
                <p>
                  In the Barocas Lab, I model aortic aneurysm mechanics, a condition affecting over 3 million Americans annually. My work integrates experimental tissue testing with finite element computational models, contributing to better rupture-risk prediction that could prevent 15,000 or more deaths per year.
                </p>
                <p>
                  Outside the lab, I bridge technical and human domains: from translating EV technologies for 10,000 or more consumers at Hyundai to supporting 800 or more students in a residential community.
                </p>
              </div>
            </Reveal>

            {/* Research interests */}
            <Reveal delay={0.15}>
              <div>
                <p className="label mb-4">Research Interests</p>
                <div className="grid grid-cols-2 gap-2">
                  {interests.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg surface group hover:border-white/[0.11] transition-all duration-200"
                      data-cursor
                    >
                      <item.icon className="w-3.5 h-3.5 text-[#52525B] group-hover:text-violet-400 transition-colors flex-shrink-0" />
                      <span className="text-[13px] text-[#71717A] group-hover:text-[#A1A1AA] transition-colors">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — Profile photo + info cards */}
          <Reveal delay={0.1} className="space-y-4">

            {/* Profile photo card */}
            <div className="surface rounded-2xl overflow-hidden p-6 flex flex-col items-center gap-5">
              {/* Circular photo */}
              <div className="relative w-40 h-40 rounded-full overflow-hidden ring-1 ring-white/[0.1] flex-shrink-0">
                <Image
                  src="/navya.jpg"
                  alt="Navya Kaushik"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="text-center">
                <p className="text-[#F4F4F5] font-semibold text-sm">Navya Kaushik</p>
                <p className="text-[#52525B] text-xs mt-0.5 font-mono">Biomedical Engineering</p>
              </div>
            </div>

            {/* Education card */}
            <div className="surface rounded-2xl p-5">
              <p className="label mb-4">Education</p>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[#F4F4F5] font-semibold text-sm">B.S. Biomedical Engineering</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#3F3F46]" />
                    <p className="text-[#52525B] text-xs">University of Minnesota, Twin Cities</p>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#3F3F46]" />
                    <p className="text-[#52525B] text-xs">Minneapolis, MN</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#F4F4F5] font-bold text-sm">3.4</p>
                  <p className="text-[#52525B] text-xs mt-1 font-mono">GPA</p>
                  <p className="text-[#3F3F46] text-[11px] mt-1 font-mono">May 2028</p>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="surface rounded-2xl p-5 flex items-start gap-3">
              <motion.span
                className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 mt-0.5"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div>
                <p className="text-[#F4F4F5] text-sm font-medium mb-1">Open to Opportunities</p>
                <p className="text-[#52525B] text-xs leading-relaxed">
                  Seeking Summer 2026 internships in biomedical research, health tech, or data science.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
