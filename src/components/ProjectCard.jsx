import { ArrowUpRight } from 'lucide-react'
import ImageSlot from './ImageSlot'
import ScrollReveal from './ScrollReveal'
import { Chip } from './ui'

export default function ProjectCard({ project }) {
  const { title, type, status, url, description, features, tech, note, image } = project
  return (
    <ScrollReveal className="h-full">
      <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-brand/40 sm:p-5">
        {/* Image slot: add a real screenshot at src/assets/images/portfolio/ (name set in data/site.js) */}
        <ImageSlot name={image} alt={`${title} project screenshot`} ratio="aspect-video" />
        <div className="mt-5 flex items-start justify-between gap-3 px-1">
          <div>
            <h3 className="font-display text-xl font-bold lg:text-2xl">{title}</h3>
            <p className="mt-1 text-sm text-muted">{type}</p>
          </div>
          <span className="shrink-0 rounded-full border border-brand/40 px-3 py-1 text-xs font-medium text-brand-light">{status}</span>
        </div>
        <p className="mt-4 px-1 text-base leading-relaxed text-muted">{description}</p>
        <ul className="mt-4 space-y-2 px-1 text-base text-ink/90">
          {features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
              {f}
            </li>
          ))}
        </ul>
        {tech.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 px-1">
            {tech.map((t) => <Chip key={t}>{t}</Chip>)}
          </div>
        )}
        <div className="mt-auto px-1 pt-5">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-light hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
            >
              Visit live site <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <p className="text-sm text-muted">{note}</p>
          )}
        </div>
      </article>
    </ScrollReveal>
  )
}
