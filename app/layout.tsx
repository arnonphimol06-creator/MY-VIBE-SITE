import '../styles/globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Arnon Phimol — Portfolio',
  description: 'Personal portfolio — placeholder content.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Khand&family=Switzer:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-black">
            <div className="container flex items-center justify-between py-6">
              <Link href="/" className="text-sm tracking-widest">ARNON PHIMOL</Link>
              <nav>
                <ul className="flex gap-6 text-sm">
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/projects">Projects</Link></li>
                </ul>
              </nav>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>

          <footer className="border-t border-black">
            <div className="container py-10 flex flex-col md:flex-row items-center justify-between">
              <div className="text-sm">ARNON PHIMOL</div>
              <div className="text-sm">© {new Date().getFullYear()} — All rights reserved (placeholder)</div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
