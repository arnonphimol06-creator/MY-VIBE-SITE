type Props = {
  year: string
  title: string
  description: string
}

export default function TimelineItem({ year, title, description }: Props) {
  return (
    <div className="flex gap-6">
      <div className="w-20 text-sm">{year}</div>
      <div className="flex-1 border-l border-black pl-6">
        <h4 className="text-lg">{title}</h4>
        <p className="mt-2 text-sm">{description}</p>
      </div>
    </div>
  )
}
