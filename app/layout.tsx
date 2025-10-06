import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sweet Box - Joy baked and wrapped with love',
  description: 'Premium cake hampers and sweet treats delivered with love',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-off-white">
        {children}
      </body>
    </html>
  )
}

