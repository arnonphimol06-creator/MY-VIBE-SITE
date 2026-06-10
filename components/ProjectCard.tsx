type Props = {
  title: string
  description: string
  category?: string
}

export default function ProjectCard({ title, description, category }: Props) {
  return (
    <article className="border border-black p-6 flex flex-col justify-between">
      <div>
        <h3 className="text-xl">{title}</h3>
        <p className="mt-3 text-sm">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-xs border border-black px-2 py-1">{category ?? 'Category'}</span>
        <a className="text-sm" href="#">View</a>
      </div>
    </article>
  )
}
