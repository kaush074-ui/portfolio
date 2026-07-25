import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Navya Kaushik - Biomedical Engineer',
  description: 'Portfolio of Navya Kaushik, Biomedical Engineering student at the University of Minnesota. Building the future of pediatric cardiac care through medical device design, biomechanics research, and applied AI.',
  keywords: ['Navya Kaushik', 'Biomedical Engineering', 'University of Minnesota', 'Medical Device', 'Pediatric CPR', 'Biomechanics', 'MATLAB', 'Python'],
  authors: [{ name: 'Navya Kaushik' }],
  openGraph: {
    title: 'Navya Kaushik - Biomedical Engineer',
    description: 'Building the future of pediatric cardiac care.',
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
      <body className="bg-bg text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
