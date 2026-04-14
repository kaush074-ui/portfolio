'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Mail, Linkedin, ExternalLink, Send, CheckCircle, ArrowRight, Copy, Check } from 'lucide-react'

const socials = [
  {
    icon: Mail,
    label: 'Email',
    value: 'kaush074@umn.edu',
    href: 'mailto:kaush074@umn.edu',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/navyakau',
    href: 'https://linkedin.com/in/navyakau',
  },
  {
    icon: ExternalLink,
    label: 'GitHub',
    value: 'github.com/navyakaushik',
    href: 'https://github.com',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1400))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('kaush074@umn.edu')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const inputClass = (field: string) =>
    `w-full bg-transparent outline-none px-4 py-3 text-[#F4F4F5] placeholder-[#3F3F46] text-sm transition-all duration-200 ${
      focused === field ? 'text-[#F4F4F5]' : ''
    }`

  const wrapClass = (field: string) =>
    `rounded-xl border transition-all duration-200 overflow-hidden ${
      focused === field ? 'border-violet-400/40 bg-white/[0.03]' : 'border-white/[0.065] bg-white/[0.02]'
    }`

  return (
    <section id="contact" className="relative py-32 border-b border-white/[0.065]">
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
            <span className="label">Contact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: '-0.03em' }}>
            <span className="text-[#F4F4F5]">Let's connect.</span>
          </h2>
          <p className="text-[#52525B] text-[15px] max-w-lg">
            Whether you are recruiting, researching, or just curious about biomedical engineering, I would love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {/* Email copy */}
            <div className="surface rounded-2xl p-5">
              <p className="label mb-3">Primary Contact</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#F4F4F5] font-medium text-sm">kaush074@umn.edu</p>
                  <p className="text-[#3F3F46] text-xs mt-0.5 font-mono">Responds within 24 hrs</p>
                </div>
                <motion.button
                  onClick={copyEmail}
                  className="p-2 rounded-lg border border-white/[0.07] text-[#52525B] hover:text-[#A1A1AA] hover:border-white/[0.12] transition-all"
                  whileTap={{ scale: 0.9 }}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </motion.button>
              </div>
            </div>

            {/* Social links */}
            {socials.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                  className="surface rounded-2xl p-4 flex items-center gap-4 hover:border-white/[0.12] transition-all group"
                  data-cursor
                >
                  <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-[#52525B] group-hover:text-violet-400 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="label text-[10px]">{s.label}</p>
                    <p className="text-[#71717A] text-xs truncate mt-0.5 group-hover:text-[#A1A1AA] transition-colors">{s.value}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#3F3F46] group-hover:text-[#71717A] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </motion.a>
              )
            })}

            {/* Availability */}
            <div className="surface rounded-2xl p-5 border-violet-400/10 bg-violet-400/[0.03]">
              <div className="flex items-center gap-2 mb-2">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-[#F4F4F5] text-sm font-medium">Open to Opportunities</span>
              </div>
              <p className="text-[#52525B] text-xs leading-relaxed">
                Actively seeking Summer 2026 internships in biomedical research, health tech, and data science.
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="surface rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[380px]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                  <p className="text-[#F4F4F5] font-semibold mb-1">Message sent</p>
                  <p className="text-[#52525B] text-sm">I will get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="surface rounded-2xl p-7 space-y-4"
                >
                  {[
                    { name: 'name',    label: 'Name',    placeholder: 'Your name',    type: 'text' },
                    { name: 'email',   label: 'Email',   placeholder: 'your@email.com', type: 'email' },
                  ].map(f => (
                    <div key={f.name}>
                      <p className="label mb-2">{f.label}</p>
                      <div className={wrapClass(f.name)}>
                        <input
                          type={f.type}
                          name={f.name}
                          value={form[f.name as keyof typeof form]}
                          onChange={handleChange}
                          onFocus={() => setFocused(f.name)}
                          onBlur={() => setFocused(null)}
                          placeholder={f.placeholder}
                          required
                          className={inputClass(f.name)}
                        />
                      </div>
                    </div>
                  ))}

                  <div>
                    <p className="label mb-2">Message</p>
                    <div className={wrapClass('message')}>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        placeholder="Tell me about the opportunity..."
                        required
                        rows={5}
                        className={inputClass('message') + ' resize-none'}
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F4F4F5] text-[#111117] font-semibold text-sm disabled:opacity-60 transition-opacity"
                    whileHover={!sending ? { backgroundColor: '#ffffff' } : {}}
                    whileTap={!sending ? { scale: 0.98 } : {}}
                  >
                    <AnimatePresence mode="wait">
                      {sending ? (
                        <motion.div key="spin" className="flex items-center gap-2"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        >
                          <motion.div
                            className="w-4 h-4 rounded-full border-2 border-[#111117]/20 border-t-[#111117]"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                          />
                          Sending
                        </motion.div>
                      ) : (
                        <motion.div key="idle" className="flex items-center gap-2"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send Message
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
