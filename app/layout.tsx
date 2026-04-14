import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Navya Kaushik — Biomedical Engineer',
  description: 'Portfolio of Navya Kaushik, Biomedical Engineering student at the University of Minnesota. Researcher in aortic biomechanics, data scientist, and future healthcare innovator.',
  keywords: ['Navya Kaushik', 'Biomedical Engineering', 'University of Minnesota', 'Research', 'MATLAB', 'Python', 'Biomechanics'],
  authors: [{ name: 'Navya Kaushik' }],
  openGraph: {
    title: 'Navya Kaushik — Biomedical Engineer',
    description: 'Engineering at the intersection of biology, data, and impact.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#050505] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
