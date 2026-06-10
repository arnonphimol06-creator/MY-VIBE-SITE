import Link from 'next/link'
import NewsletterForm from '../components/NewsletterForm'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const featured = Array.from({ length: 3 }).map((_, i) => ({
    id: i + 1,
    title: `Project Title ${i + 1}`,
    description: 'One-sentence placeholder description for this project.'
  }))

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-6xl leading-tight">Building meaningful things.</h1>
            <p className="mt-6 text-lg">Short supporting paragraph — placeholder copy describing the focus and approach.</p>
            <div className="mt-8 flex gap-4">
              <Link href="#newsletter" className="inline-block border border-black px-6 py-3">Join Newsletter</Link>
              <Link href="/projects" className="inline-block px-6 py-3">View Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Intro</h2>
          <div className="mt-4 max-w-2xl">
            <p className="mt-4">Placeholder paragraph one introducing Arnon. Replace with real copy.</p>
            <p className="mt-4">Placeholder paragraph two with a brief contextual sentence.</p>
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Featured Projects</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map(p => (
              <ProjectCard key={p.id} title={p.title} description={p.description} />
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Newsletter</h2>
          <p className="mt-4 max-w-2xl">Subscribe to a weekly newsletter — placeholder description.</p>
          <div className="mt-6 max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  )
}
