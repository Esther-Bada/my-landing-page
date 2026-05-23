import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import CustomCursor from '@/components/ui/CustomCursor'
import MobileBottomBar from '@/components/ui/MobileBottomBar'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SolaStyleNG — Wear Your Culture, Own Your Style',
  description:
    'SolaStyleNG is a Nigerian ready-to-wear fashion brand celebrating African textiles — Adire, Ankara, and Asooke — transformed into bold, modern fashion for women.',
  keywords: ['african fashion', 'ankara', 'adire', 'asooke', 'nigerian fashion', 'ready-to-wear', 'lagos'],
  openGraph: {
    title: 'SolaStyleNG — Wear Your Culture, Own Your Style',
    description: 'Bold African prints. Modern silhouettes. Made for you.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileBottomBar />
      </body>
    </html>
  )
}
