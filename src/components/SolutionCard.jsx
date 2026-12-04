import { Check } from "lucide-react";
import ImageSlot from "./ImageSlot";
import ScrollReveal from "./ScrollReveal";

export default function SolutionCard({ solution, className = "" }) {
  const { icon: Icon, title, text, points, image, imageAlt } = solution;

  return (
    <ScrollReveal className={`h-full ${className}`}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-3.5 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_15px_40px_-10px_rgba(139,92,246,0.25)] sm:p-4">
        {/* Background glow */}
        <div className="pointer-events-none absolute -bottom-16 -right-12 h-36 w-2/3 rotate-[-12deg] rounded-full bg-gradient-to-r from-brand/0 via-brand/10 to-brand/20 blur-2xl transition-all duration-500 group-hover:via-brand/20 group-hover:to-brand/30" />

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl border border-line">
          <div className="transition-transform duration-700 group-hover:scale-[1.04]">
            <ImageSlot
              name={image}
              alt={imageAlt}
              ratio="h-[150px] sm:h-[175px]"
              className="rounded-2xl"
            />
          </div>
        </div>

        {/* Icon, title and description */}
        <div className="relative z-10 mt-4 flex items-start gap-3 px-1">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand-light shadow-[0_0_20px_rgba(139,92,246,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
            <Icon size={23} strokeWidth={2.2} aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
              {text}
            </p>
          </div>
        </div>

        {/* Features */}
        <ul className="relative z-10 mt-4 space-y-2 px-1 pb-2 text-sm text-ink/80 sm:text-[15px]">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex size-[19px] shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-light transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>

              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </article>
    </ScrollReveal>
  );
}
