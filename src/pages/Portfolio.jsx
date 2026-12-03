import { Info } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import ScrollReveal from '../components/ScrollReveal'
import { PageHeader, Section } from '../components/ui'
import { projects } from '../data/site'

export default function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader badge="Portfolio" title="Portfolio" text="A look at projects we have built and are exploring." />
      <Section className="pt-6 lg:pt-8">
        <ScrollReveal className="mb-8 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-base leading-relaxed text-muted shadow-card">
          <Info size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-light" />
          <p>These are our own projects, not client work. Only projects with a live link are deployed; the others are labelled with their current status.</p>
        </ScrollReveal>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </Section>
    </section>
  )
}
