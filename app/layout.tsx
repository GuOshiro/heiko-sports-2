import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter, Noto_Serif_JP } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { CartProvider } from '@/lib/context/CartContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'

import './globals.css'

// ── Fonts ──────────────────────────────────────────────────
const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const notoSerifJP = Noto_Serif_JP({
  weight: ['700', '900'],
  subsets: ['latin'],
  variable: '--font-noto-jp',
  display: 'swap',
  preload: false, // avoid preloading large JP font subset
})

// ── Metadata ───────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default:  'HEIKO SPORTS — 闘魂 Fighting Spirit',
    template: '%s | HEIKO SPORTS',
  },
  description: 'Estampas esportivas com alma japonesa. Coleções limitadas de streetwear inspiradas nas artes marciais e tradição nipônica.',
  keywords: ['heiko sports', 'streetwear', 'japonês', 'kanji', 'fighting spirit', 'moda esportiva', 'camiseta', 'sumo'],
  authors: [{ name: 'Heiko Sports' }],
  creator: 'Heiko Sports',
  openGraph: {
    type:        'website',
    locale:      'pt_BR',
    url:         'https://sports.heiko.store',
    siteName:    'HEIKO SPORTS',
    title:       'HEIKO SPORTS — 闘魂 Fighting Spirit',
    description: 'Estampas esportivas com alma japonesa. Coleções limitadas.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'HEIKO SPORTS — 闘魂',
    description: 'Estampas esportivas com alma japonesa.',
    images:      ['/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sports.heiko.store'
  ),
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
}

// ── Announcement Bar (server component) ───────────────────
function AnnouncementBar() {
  return (
    <div className="bg-brand-red text-white text-center py-2.5 px-5 text-[12px] font-bold tracking-[2px] uppercase">
      🚚 FRETE GRÁTIS ACIMA DE R$299 &nbsp;·&nbsp; NOVA COLEÇÃO DISPONÍVEL &nbsp;·&nbsp; 闘魂 ESPÍRITO DE LUTA
    </div>
  )
}

// ── Root Layout ────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${bebasNeue.variable} ${inter.variable} ${notoSerifJP.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-brand-black text-brand-white font-body antialiased">
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>

        {/* Toast notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#161616',
              color: '#f5f5f5',
              border: '1px solid #222',
              borderRadius: '4px',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#e0151a', secondary: '#f5f5f5' } },
          }}
        />

        {/* Vercel Analytics & Speed Insights */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
