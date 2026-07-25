'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, ArrowUpRight } from 'lucide-react'

export default function Certification() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="certification" className="relative py-20 md:py-24 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="card-glass rounded-[24px] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent-soft border border-accent/25 flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5 text-accent-2" />
          </div>

          <div className="flex-1">
            <p className="eyebrow mb-2">05 - Certification</p>
            <h3 className="font-display text-[26px] md:text-[32px] font-semibold leading-tight text-ink tracking-tight mb-3">
              AI for Energy and Biomedical Applications
            </h3>
            <p className="text-[16px] text-ink-2 leading-[1.6] max-w-2xl">
              University of Michigan · Jun - Jul 2026. Predictive maintenance, demand forecasting, energy storage optimization; AI-driven medical image analysis, genomic data interpretation, and disease progression modeling.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="chip chip-accent">Completed 2026</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
