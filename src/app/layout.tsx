import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Acme SaaS',
  description: 'Unlock your team\'s full potential with our powerful SaaS platform.',
  keywords: ['saas', 'software', 'technology', 'pricing', 'features'],
  openGraph: {
    title: 'Acme SaaS',
    description: 'Unlock your team\'s full potential with our powerful SaaS platform.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <main className="min-h-screen">
          {children}
        </main>

      </body>
    </html>
  )
}