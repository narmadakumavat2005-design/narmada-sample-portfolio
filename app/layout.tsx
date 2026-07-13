import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Narmada Kumavat | MERN Stack Developer',
  description: 'Turning Ideas into High-Performance Digital Experiences. MERN Stack Developer based in Ahmedabad, India.',
  keywords: ['MERN Stack Developer', 'React Developer', 'Next.js Developer', 'Full Stack Developer', 'Web Developer'],
  authors: [{ name: 'Narmada Kumavat' }],
  creator: 'Narmada Kumavat',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://narmadakumavat.com',
    title: 'Narmada Kumavat | MERN Stack Developer',
    description: 'Turning Ideas into High-Performance Digital Experiences. MERN Stack Developer based in Ahmedabad, India.',
    siteName: 'Narmada Kumavat Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narmada Kumavat | MERN Stack Developer',
    description: 'Turning Ideas into High-Performance Digital Experiences. MERN Stack Developer based in Ahmedabad, India.',
    creator: '@narmadakumavat',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
