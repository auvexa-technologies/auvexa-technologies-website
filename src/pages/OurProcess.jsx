import {
  Search,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Headset,
  Check,
} from "lucide-react";

import ScrollReveal from "../components/ScrollReveal";
import { PageHeader, Section } from "../components/ui";
import { processSteps } from "../data/site";

const processIcons = [Search, Palette, Code2, ShieldCheck, Rocket, Headset];

const processNumberStyles = [
  "border-violet-600/50 bg-violet-500/15 text-violet-400",
  "border-sky-600/50 bg-sky-500/15 text-sky-400",
  "border-teal-600/50 bg-teal-500/15 text-teal-400",
  "border-rose-600/50 bg-rose-500/15 text-rose-400",
  "border-indigo-600/50 bg-indigo-500/15 text-indigo-400",
  "border-green-600/50 bg-green-500/15 text-green-400",
];

export default function OurProcess() {
  return (
    <section id="process" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Our Process"
        title="Our"
        accent="Process"
        text="A clear workflow from first conversation to ongoing support, so you always know what happens next."
      />

      <Section className="pt-6 lg:pt-8">
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {processSteps.map((step, index) => {
            const Icon = processIcons[index] || Code2;

            return (
              <ScrollReveal as="li" key={step.title} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg sm:p-7">
                  {/* Background glow */}
                  <div className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-brand/5 blur-3xl transition-all duration-300 group-hover:bg-brand/15" />

                  {/* Step number and icon */}
                  <div className="relative flex items-center justify-between">
                    <span
                      className={`flex size-11 items-center justify-center rounded-full border font-display text-sm font-bold transition-all duration-300 group-hover:scale-110 ${
                        processNumberStyles[index] ||
                        "border-violet-400/40 bg-violet-500/10 text-violet-300"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex size-12 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand-light transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="relative mt-6 font-display text-xl font-bold text-ink sm:text-2xl">
                    {step.title}
                  </h2>

                  {/* Description */}
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                    {step.text}
                  </p>

                  {/* Step indicator */}
                  <div className="relative mt-6 flex items-center gap-2 border-t border-line pt-4">
                    <Check
                      size={15}
                      className="text-brand-light"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium tracking-wide text-brand-light">
                      STEP {index + 1} OF {processSteps.length}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </ol>
      </Section>
    </section>
  );
}
