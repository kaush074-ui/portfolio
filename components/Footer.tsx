'use client'

import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-10 bg-bg-2/50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-ink text-bg font-display font-medium text-[11px] flex items-center justify-center leading-none">
              N
            </span>
            <span className="text-[13px] text-ink-2 font-medium">Navya Kaushik</span>
            <span className="text-ink-4 text-[13px]">·</span>
            <span className="text-[13px] text-ink-3">Biomedical Engineer</span>
          </div>

          <div className="flex items-center gap-6 mono text-[11px] text-ink-3 uppercase tracking-wider">
            <span>© {new Date().getFullYear()}</span>
            <span>Minneapolis, MN</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 hover:text-accent-2 transition-colors"
            >
              Back to top
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
