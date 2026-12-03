import { Layers, Star } from 'lucide-react'
import ImageSlot from './ImageSlot'
import ScrollReveal from './ScrollReveal'
import { Chip } from './ui'

function List({ icon: Icon, title, items }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-base font-semibold text-brand-light">
        <Icon size={18} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink/90">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ServiceCard({ service }) {
  const { icon: Icon, title, overview, features, benefits, tech, image, imageAlt } = service
  return (
    <ScrollReveal className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-brand/40 sm:p-5">
        {/* Image slot: file name comes from data/site.js (see src/assets/images/services/) */}
        <ImageSlot name={image} alt={imageAlt} />
        <div className="mt-5 flex items-start gap-4 px-1">
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand-light">
            <Icon size={28} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
            <p className="mt-1.5 text-base leading-relaxed text-muted">{overview}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-5 px-1 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-line">
          <div className="sm:pr-6"><List icon={Layers} title="Key features" items={features} /></div>
          <div className="sm:pl-6"><List icon={Star} title="Business benefits" items={benefits} /></div>
        </div>
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl bg-brand/10 px-4 py-3">
            <h3 className="mr-1 text-base font-semibold text-brand-light">Technologies used:</h3>
            {tech.map((t) => <Chip key={t}>{t}</Chip>)}
          </div>
        </div>
      </article>
    </ScrollReveal>
  )
}
