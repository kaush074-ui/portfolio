'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Linkedin, ArrowUpRight, Copy, Check } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('kaush074@umn.edu')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="relative py-32 md:py-44 border-t border-line overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-12 md:mb-16">
            <span className="eyebrow">06 - Contact</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          {/* Bold closing statement */}
          <h2 className="font-display text-[48px] md:text-[80px] lg:text-[100px] font-medium leading-[0.95] tracking-tight text-ink mb-16 md:mb-20 max-w-6xl">
            Let&rsquo;s build{' '}
            <span className="italic font-light text-accent-2">something</span>
            <br />
            that reaches <span className="italic font-light">real people</span>.
          </h2>

          <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 md:gap-16 items-start">

            {/* Left - email + linkedin big buttons */}
            <div className="space-y-3">
              <button
                onClick={copyEmail}
                data-cursor
                className="group w-full card-solid rounded-[20px] p-6 md:p-7 flex items-center justify-between hover:border-accent/40 transition-all"
              >
                <div className="flex items-center gap-5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-accent-soft border border-accent/25 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-accent-2" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="eyebrow mb-1 text-[10px]">Email</p>
                    <p className="font-display text-[20px] md:text-[24px] font-medium text-ink truncate">kaush074@umn.edu</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-ink-3 text-[12px] flex-shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-2" />
                      <span className="text-accent-2">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </div>
              </button>

              <a
                href="https://linkedin.com/in/navyakau"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="group w-full card-solid rounded-[20px] p-6 md:p-7 flex items-center justify-between hover:border-accent/40 transition-all"
              >
                <div className="flex items-center gap-5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-accent-soft border border-accent/25 flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-4 h-4 text-accent-2" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="eyebrow mb-1 text-[10px]">LinkedIn</p>
                    <p className="font-display text-[20px] md:text-[24px] font-medium text-ink truncate">linkedin.com/in/navyakau</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-3 group-hover:text-accent-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </a>
            </div>

            {/* Right - meta */}
            <div className="space-y-7 pt-2">
              <div>
                <p className="eyebrow mb-3">Currently</p>
                <p className="text-[17px] text-ink-2 leading-[1.6] max-w-md">
                  Interning at the Earl E. Bakken Medical Device Center · researching in the Barocas Lab · shipping AnalyzerAI.
                </p>
              </div>

              <div>
                <p className="eyebrow mb-3">Looking For</p>
                <p className="text-[17px] text-ink-2 leading-[1.6] max-w-md">
                  Winter 2026 and Summer 2027 internships in medical device R&amp;D, health tech, and biomedical AI.
                </p>
              </div>

              <div className="pt-5 border-t border-line max-w-md">
                <p className="eyebrow mb-3">Based In</p>
                <p className="text-[17px] text-ink-2 leading-[1.6]">
                  Minneapolis, MN &middot; open to relocation.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
