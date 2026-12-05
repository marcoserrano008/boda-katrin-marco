import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { weddingData } from '@/lib/wedding-data'
import './globals.css'

const metadataBase = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  : process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : new URL('http://localhost:3000')

export const metadata: Metadata = {
  metadataBase,
  title: weddingData.seo.title,
  description: weddingData.seo.description,
  applicationName: weddingData.seo.applicationName,
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    title: weddingData.seo.title,
    description: weddingData.seo.description,
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/novios_imagen-IyBG8DkY0Ubce8roWDzzyx9q3ijj5b.jpeg',
        alt: weddingData.seo.socialImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: weddingData.seo.title,
    description: weddingData.seo.description,
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/novios_imagen-IyBG8DkY0Ubce8roWDzzyx9q3ijj5b.jpeg'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FBF6EC',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
