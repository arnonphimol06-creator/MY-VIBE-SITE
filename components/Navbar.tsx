"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-black">
      <div className="container flex items-center justify-between py-6">
        <Link href="/" className="text-sm tracking-widest">ARNON PHIMOL</Link>
        <nav>
          <button className="md:hidden" onClick={() => setOpen(!open)}>Menu</button>
          <ul className={`md:flex gap-6 text-sm ${open ? 'block' : 'hidden'}`}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
