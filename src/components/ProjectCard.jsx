import {
  ArrowUpRight,
  CalendarDays,
  Check,
  HeartPulse,
  Info,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

import ImageSlot from "./ImageSlot";
import ScrollReveal from "./ScrollReveal";
import { Chip } from "./ui";

export default function ProjectCard({ project }) {
  const { title, type, status, url, description, features, tech, note, image } =
    project;

  // Different accent colours for each project
  const isMediBook = title === "MediBook";
  const isEventBook = title === "EventBook";

  const accent = isMediBook
    ? {
        border: "hover:border-blue-400/60",
        glow: "from-blue-500/20",
        icon: "from-blue-500 to-cyan-500",
        badge: "border-blue-400/40 text-blue-400 bg-blue-500/10",
        check: "from-blue-500 to-cyan-500",
        bottom: "bg-blue-500",
        button: "from-blue-600 to-cyan-500",
      }
    : isEventBook
      ? {
          border: "hover:border-fuchsia-400/60",
          glow: "from-fuchsia-500/20",
          icon: "from-fuchsia-500 to-purple-600",
          badge: "border-fuchsia-400/40 text-fuchsia-400 bg-fuchsia-500/10",
          check: "from-fuchsia-500 to-purple-600",
          bottom: "bg-fuchsia-500",
          button: "from-fuchsia-600 to-purple-600",
        }
      : {
          border: "hover:border-violet-400/60",
          glow: "from-violet-500/20",
          icon: "from-violet-500 to-purple-600",
          badge: "border-violet-400/40 text-violet-400 bg-violet-500/10",
          check: "from-violet-500 to-purple-600",
          bottom: "bg-violet-500",
          button: "from-violet-600 to-purple-600",
        };

  const ProjectIcon = isMediBook
    ? HeartPulse
    : isEventBook
      ? CalendarDays
      : title === "NovaCart"
        ? ShoppingCart
        : Sparkles;

  return (
    <ScrollReveal className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/90 p-3 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${accent.border} sm:p-4`}
      >
        {/* Subtle background glow */}
        <div
          className={`pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
        />

        {/* Project image and status */}
        <div className="relative overflow-hidden rounded-2xl border border-line">
          <div className="transition-transform duration-700 group-hover:scale-[1.04]">
            <ImageSlot
              name={image}
              alt={`${title} project screenshot`}
              ratio="aspect-video"
              className="rounded-2xl"
            />
          </div>

          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-md ${accent.badge}`}
          >
            <span
              className={`size-2 rounded-full ${
                status === "Live demo"
                  ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  : "bg-yellow-400"
              }`}
            />
            {status}
          </span>
        </div>

        {/* Project heading */}
        <div className="relative mt-4 flex items-center justify-between gap-3 px-1">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent.icon} text-white shadow-lg`}
            >
              <ProjectIcon size={21} aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <p className="mt-0.5 text-xs text-muted sm:text-sm">{type}</p>
            </div>
          </div>

          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} project`}
              className="shrink-0 rounded-lg p-2 text-brand-light transition-all hover:bg-brand/10 hover:text-ink"
            >
              <ArrowUpRight size={21} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="relative mt-4 px-1 text-sm leading-relaxed text-muted sm:text-[15px]">
          {description}
        </p>

        {/* Features in two columns */}
        <ul className="relative mt-4 grid grid-cols-1 gap-x-3 gap-y-2 px-1 text-sm sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span
                className={`mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${accent.check} text-white`}
              >
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="leading-relaxed text-ink/90">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Technology stack */}
        {tech.length > 0 && (
          <div className="relative mt-4 border-t border-line pt-3">
            <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted">
              Technology stack
            </p>

            <div className="flex flex-wrap gap-2 px-1">
              {tech.map((technology) => (
                <Chip key={technology}>{technology}</Chip>
              ))}
            </div>
          </div>
        )}

        {/* Bottom action */}
        <div className="relative mt-auto flex items-center justify-between gap-3 px-1 pt-5">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${accent.button} px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light`}
            >
              Visit live site
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/70 px-3 py-2.5 text-xs text-muted">
              <Info size={15} className="text-brand-light" aria-hidden="true" />
              {note || "Project currently in development."}
            </div>
          )}
        </div>

        {/* Bottom accent line */}
        <div
          className={`absolute bottom-0 left-0 h-1 w-0 ${accent.bottom} transition-all duration-500 group-hover:w-full`}
        />
      </article>
    </ScrollReveal>
  );
}
