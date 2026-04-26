import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Scrive — Before you build, you scrive.',
  description:
    'The visual architecture tool for developers who treat building as a craft. Design your stack, set your conventions, download a production-ready project structure in seconds.',
  keywords: [
    'developer tools',
    'project scaffolding',
    'software architecture',
    'tech stack',
    'boilerplate generator',
    'visual architecture'
  ],
  authors: [{ name: 'Newman' }],
  creator: 'Newman',
  metadataBase: new URL('https://scrive.dev'),
  openGraph: {
    title: 'Scrive — Before you build, you scrive.',
    description:
      'The visual architecture tool for developers who treat building as a craft.',
    url: 'https://scrive.dev',
    siteName: 'Scrive',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Scrive — Before you build, you scrive.'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scrive — Before you build, you scrive.',
    description:
      'The visual architecture tool for developers who treat building as a craft.',
    creator: '@newman_phinehas'
  },
  robots: {
    index: true,
    follow: true
  }
}

export default function RootLayout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  )
}
