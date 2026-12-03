import ScrollReveal from '../components/ScrollReveal'
import { PageHeader, Section } from '../components/ui'
import { processSteps } from '../data/site'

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
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {processSteps.map((s, i) => (
            <ScrollReveal as="li" key={s.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card transition-colors hover:border-brand/40 sm:p-7">
              <span className="flex size-10 items-center justify-center rounded-full border border-brand/50 font-display text-sm font-semibold text-brand-light">
                {i + 1}
              </span>
              <h2 className="mt-5 font-display text-xl font-bold lg:text-2xl">{s.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{s.text}</p>
            </ScrollReveal>
          ))}
        </ol>
      </Section>
    </section>
  )
}
