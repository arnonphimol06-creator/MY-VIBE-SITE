"use client"

import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return <div className="p-6 border border-black">Thanks — placeholder success message.</div>
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3" aria-label="Subscribe to newsletter">
      <label htmlFor="email" className="sr-only">Email address</label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="flex-1 border border-black px-4 py-3"
      />
      <button type="submit" className="border border-black px-6 py-3">Subscribe</button>
    </form>
  )
}
