import ImageSlot from './ImageSlot'
import ScrollReveal from './ScrollReveal'

/** `className` carries the grid column span, set by the Solutions page. */
export default function SolutionCard({ solution, className = '' }) {
  const { icon: Icon, title, text, points, image, imageAlt } = solution
  return (
    <ScrollReveal className={`h-full ${className}`}>
      <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-brand/40 sm:p-5">
        {/* Image slot: file name comes from data/site.js (see src/assets/images/solutions/) */}
        <ImageSlot name={image} alt={imageAlt} />
        <div className="mt-5 flex items-start gap-4 px-1 pb-1">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand-light">
            <Icon size={24} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold lg:text-2xl">{title}</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
            <ul className="mt-4 space-y-2 text-base text-ink/90">
              {points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </ScrollReveal>
  )
}
