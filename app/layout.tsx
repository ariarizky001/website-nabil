import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nabil Firman Nayaka - Portfolio & Resume',
  description: 'Portfolio profesional Nabil Firman Nayaka, English Education Student & Tutor',
  keywords: 'Nabil, Portfolio, Resume, Tutor, English',
  authors: [{ name: 'Nabil Firman Nayaka' }],
  openGraph: {
    title: 'Nabil Firman Nayaka - Portfolio & Resume',
    description: 'Portfolio profesional Nabil Firman Nayaka',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  )
}
