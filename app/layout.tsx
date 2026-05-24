// app/layout.tsx
import type { Metadata } from 'next'
import { Orbitron, Space_Grotesk, Poppins } from 'next/font/google'
import './globals.css'
import ThemeProvider from '@/components/ThemeProvider'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Peehuz World | Coming Soon',
  description: 'One World. Infinite Choices. Experience the future of lifestyle and luxury. Launching soon.',
  openGraph: {
    title: 'Peehuz World | Coming Soon',
    description: 'One World. Infinite Choices. Experience the future of lifestyle and luxury. Launching soon.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${orbitron.variable} ${spaceGrotesk.variable} ${poppins.variable} font-sans`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}