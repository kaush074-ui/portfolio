'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const scenes = [
  { video: `${BASE}/gen/portrait-scene2.mp4`, poster: `${BASE}/gen/scene2-desk.png` },
  { video: `${BASE}/gen/portrait-scene3.mp4`, poster: `${BASE}/gen/scene3-device.png` },
]

function PortraitReel() {
  const [idx, setIdx] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.load()
    v.play().catch(() => { /* autoplay blocked; poster still shows */ })
  }, [idx])

  const advance = () => setIdx(i => (i + 1) % scenes.length)

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-bg-2 border border-line">
      {/* Poster fallback layer - always visible under the video */}
      <img
        src={scenes[idx].poster}
        alt="Navya Kaushik"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Cross-fade video layer */}
      <AnimatePresence mode="wait">
        <motion.video
          key={idx}
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-top z-10"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={advance}
          onError={advance}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <source src={scenes[idx].video} type="video/mp4" />
        </motion.video>
      </AnimatePresence>

      {/* Vignette */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-ink/15 via-transparent to-transparent" />

      {/* Discreet scene indicator dots (no labels) */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
        {scenes.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Scene ${i + 1}`}
            className={`h-1 rounded-full transition-all ${i === idx ? 'w-6 bg-bg/80' : 'w-3 bg-bg/40 hover:bg-bg/60'}`}
          />
        ))}
      </div>
    </div>
  )
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        <Reveal>
          <div className="flex items-center gap-4 mb-16 md:mb-24">
            <span className="eyebrow">01 - About</span>
            <div className="flex-1 h-px bg-line" />
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-12 lg:gap-24 items-start">

          {/* Left - Multi-scene portrait reel */}
          <Reveal delay={0.05}>
            <div className="relative">
              <PortraitReel />

              {/* Corner badge */}
              <div className="absolute -bottom-5 -right-4 md:-bottom-7 md:-right-7 card-solid rounded-2xl px-6 py-4 flex items-center gap-3 z-40">
                <div className="w-10 h-10 rounded-full bg-accent-soft border border-accent/25 flex items-center justify-center">
                  <span className="font-display font-semibold text-accent-2 text-[14px]">M</span>
                </div>
                <div>
                  <p className="text-[12px] font-semibold mono uppercase tracking-wider text-ink-3">B.S. BME · UMN</p>
                  <p className="text-[15px] font-display font-semibold text-ink">Class of 2028</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right - Bio */}
          <div className="space-y-10 lg:pt-4">
            <Reveal delay={0.1}>
              <h2 className="h-section">
                Engineering where{' '}
                <span className="italic font-light text-accent-2">biology</span>,
                <br />
                <span className="italic font-light">data</span>, and{' '}
                <span className="italic font-light text-accent-2">human care</span> meet.
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-5 text-[17px] md:text-[19px] leading-[1.65] text-ink-2 font-normal max-w-xl">
                <p>
                  I&rsquo;m a Biomedical Engineering student at the University of Minnesota (Dean&rsquo;s List, GPA 3.54), currently designing a pediatric mechanical CPR device at the{' '}
                  <span className="text-ink font-semibold">Earl E. Bakken Medical Device Center</span> - where I&rsquo;ve contributed to a provisional patent and pitched to five venture capital firms.
                </p>
                <p>
                  In the <span className="text-ink font-semibold">Barocas Lab</span>, I model aortic aneurysm mechanics - bridging ex vivo tensile testing with finite element simulations to advance rupture-risk prediction for a disease that kills 15,000 Americans every year.
                </p>
                <p>
                  My path spans medical device design, tissue biomechanics, and EV sustainability engineering - with a single thread throughout: turning technical work into something that reaches real people.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 pt-6 border-t border-line max-w-xl">
                <div>
                  <p className="eyebrow mb-2 text-[11px]">Focus</p>
                  <p className="text-[15px] text-ink font-semibold">Pediatric Cardiac Devices</p>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-[11px]">Location</p>
                  <p className="text-[15px] text-ink font-semibold">Minneapolis, MN</p>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-[11px]">Graduation</p>
                  <p className="text-[15px] text-ink font-semibold">May 2028</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
