import NewsletterForm from '../../components/NewsletterForm'
import TimelineItem from '../../components/TimelineItem'

export default function About() {
  const timeline = Array.from({ length: 5 }).map((_, i) => ({
    year: `20${10 + i}`,
    title: `Placeholder Title ${i + 1}`,
    description: 'Short placeholder description for this timeline item.'
  }))

  return (
    <div>
      <section className="section">
        <div className="container">
          <h1 className="text-4xl">About</h1>
          <div className="mt-6 max-w-3xl">
            <p>Placeholder biography paragraph one about background, approach, and interests.</p>
            <p className="mt-4">Placeholder biography paragraph two focusing on values and practice.</p>
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Timeline</h2>
          <div className="mt-6 space-y-6">
            {timeline.map((t, idx) => (
              <TimelineItem key={idx} year={t.year} title={t.title} description={t.description} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Skills & Interests</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border border-black p-3 text-sm">Placeholder Skill {i + 1}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="container">
          <h2 className="text-3xl">Newsletter</h2>
          <div className="mt-4 max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  )
}
