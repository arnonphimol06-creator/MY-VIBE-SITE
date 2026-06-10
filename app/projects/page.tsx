import ProjectCard from '../../components/ProjectCard'

export default function Projects() {
  const projects = Array.from({ length: 9 }).map((_, i) => ({
    id: i + 1,
    title: `Project ${i + 1}`,
    description: 'Short placeholder description for this project.',
    category: 'Placeholder'
  }))

  return (
    <div>
      <section className="section">
        <div className="container">
          <h1 className="text-4xl">Projects</h1>
          <p className="mt-4 max-w-2xl">A curated archive of placeholder projects. Replace with real work.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => (
              <ProjectCard key={p.id} title={p.title} description={p.description} category={p.category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
