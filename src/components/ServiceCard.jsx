import { Layers } from "lucide-react";
import ImageSlot from "./ImageSlot";
import ScrollReveal from "./ScrollReveal";
import { Chip } from "./ui";

function List({ items }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-brand-light">
        <Layers size={16} aria-hidden="true" />
        Key features
      </h3>

      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink/90">
        {items.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServiceCard({ service }) {
  const {
    icon: Icon,
    title,
    overview,
    features,
    tech,
    image,
    imageAlt,
  } = service;

  return (
    <ScrollReveal className="h-full">
      <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-3.5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 sm:p-4">
        {/* Service image */}
        <div className="h-[190px] overflow-hidden rounded-xl">
          <ImageSlot
            name={image}
            alt={imageAlt}
            ratio="h-full"
            className="rounded-xl"
          />
        </div>

        {/* Title and description */}
        <div className="mt-4 flex items-start gap-3">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
            <Icon size={22} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold sm:text-xl">
              {title}
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-muted">
              {overview}
            </p>
          </div>
        </div>

        {/* Key features */}
        <div className="mt-4">
          <List items={features} />
        </div>

        {/* Technologies */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-brand/10 p-3">
            <h3 className="w-full text-sm font-semibold text-brand-light">
              Technologies:
            </h3>

            {tech.map((technology) => (
              <Chip key={technology}>{technology}</Chip>
            ))}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}
