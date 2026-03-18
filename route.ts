import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CartSidebar } from '@/components/CartSidebar'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: { default: 'ENOVA Foods', template: '%s | ENOVA Foods' },
  description: 'Snacks, granolas e produtos wellness. Marcas Agtal, Monama, &joy e Ki-Suco.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  )
}
