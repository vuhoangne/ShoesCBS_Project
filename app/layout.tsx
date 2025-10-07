import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/contexts/cart-context'
import { AuthProvider } from '@/contexts/auth-context'
import { OrderProvider } from '@/contexts/order-context'
import { FavoritesProvider } from '@/contexts/favorites-context'
import { ToastProvider } from '@/components/toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'CYBERSOFT - Premium Sneakers',
  description: 'Step into excellence with our curated collection of premium sneakers',
  generator: 'CYBERSOFT',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ToastProvider>
          <AuthProvider>
            <OrderProvider>
              <FavoritesProvider>
                <CartProvider>
                  {children}
                </CartProvider>
              </FavoritesProvider>
            </OrderProvider>
          </AuthProvider>
        </ToastProvider>
        <Analytics />
      </body>
    </html>
  )
}
