'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const experiences = [
  {
    num: '01',
    company: 'Earl E. Bakken Medical Device Center',
    role: 'Medical Device Intern',
    org: 'University of Minnesota',
    period: 'Jun 2026 - Present',
    location: 'Minneapolis, MN',
    image: `${BASE}/gen/exp-bakken.png`,
    tag: 'Med-Device R&D',
    focus: 'Pediatric Cardiac',
    bullets: [
      'Designing a novel pediatric mechanical CPR device for E-CPR & ECMO - the first dedicated tool for pediatric chest compressions.',
      'Translating stakeholder & clinical requirements into engineering specs in CAD and MATLAB, improving compression consistency.',
      'Filed a provisional patent application; performed feasibility, competitive landscape, and reimbursement analysis.',
      'Pitched to 5 venture capital firms and healthcare-innovation stakeholders on clinical impact and commercialization strategy.',
    ],
    stat: { n: '20,000+', label: 'pediatric cardiac arrests / yr in the U.S.' },
  },
  {
    num: '02',
    company: 'Barocas Lab',
    role: 'Undergraduate Research Assistant',
    org: 'University of Minnesota',
    period: 'Sep 2025 - Present',
    location: 'Minneapolis, MN',
    image: `${BASE}/gen/exp-barocas.png`,
    tag: 'Biomechanics Research',
    focus: 'Aortic Aneurysm',
    bullets: [
      'Experimental testing & computational modeling of aortic aneurysm biomechanics in MATLAB and Python.',
      'Mechanical characterization of ex vivo aortic tissue via uniaxial tensile testing; stress-strain analysis w/ statistical pipelines.',
      'Integrating tissue data into finite element models with graduate researchers to advance rupture-risk prediction.',
    ],
    stat: { n: '15,000+', label: 'lives / yr targeted by rupture-risk research' },
  },
  {
    num: '03',
    company: 'Hyundai Motors Inc.',
    role: 'EV Sustainability & Technology Intern',
    org: 'New Delhi, India',
    period: 'Mar - Aug 2024',
    location: 'New Delhi, IN',
    image: `${BASE}/gen/exp-hyundai.png`,
    tag: 'Industry · EV Systems',
    focus: 'Sustainability',
    bullets: [
      'Analyzed EV systems, battery technologies, and sustainable design in MATLAB and PowerBI.',
      'Power-management simulations identified optimization opportunities that reduced projected power loss by 5%.',
      'Led sustainability outreach engaging 10,000+ next-gen vehicle owners; workshop satisfaction 90%+.',
    ],
    stat: { n: '10,000+', label: 'consumers reached across New Delhi region' },
  },
]

function Panel({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const flip = index % 2 === 1

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
    >
      {/* Image */}
      <div className={`relative order-1 ${flip ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-bg-2 border border-line">
          <motion.img
            src={exp.image}
            alt={exp.company}
            className="w-full h-full object-cover"
            initial={{ scale: 1.08 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="chip chip-accent bg-bg/90 backdrop-blur">{exp.tag}</span>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className={`order-2 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-display text-[72px] font-light text-accent leading-none">{exp.num}</span>
          <div className="flex-1 h-px bg-line" />
          <span className="mono text-[12px] font-semibold text-ink-2 tracking-wider">{exp.period}</span>
        </div>

        <p className="eyebrow mb-3 text-ink-2">{exp.role}</p>
        <h3 className="font-display text-[28px] md:text-[36px] font-semibold leading-[1.1] text-ink mb-3 tracking-tight">
          {exp.company}
        </h3>
        <p className="text-[14.5px] font-medium text-ink-3 mb-7">{exp.org} · {exp.location}</p>

        <ul className="space-y-3.5 mb-8 max-w-xl">
          {exp.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-[16px] text-ink-2 leading-[1.6]">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="inline-flex items-center gap-4 pt-5 border-t border-line max-w-xl w-full">
          <span className="font-display text-[32px] font-semibold text-ink leading-none">{exp.stat.n}</span>
          <span className="text-[14px] font-medium text-ink-3 leading-snug">{exp.stat.label}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-32 md:py-40 border-t border-line bg-bg-2/40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20 md:mb-28"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="eyebrow">02 - Experience</span>
            <div className="flex-1 h-px bg-line" />
          </div>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <h2 className="h-section max-w-3xl">
              From bench to <span className="italic font-light">bedside</span> - three years across research, industry, and clinical innovation.
            </h2>
            <a
              href={`${BASE}/resume.pdf`}
              download
              className="hidden md:inline-flex items-center gap-2 text-[13px] text-ink hover:text-accent-2 transition-colors link-hover"
            >
              Download Full CV
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        <div className="space-y-28 md:space-y-40">
          {experiences.map((exp, i) => <Panel key={exp.num} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  )
}
