import { Eye, Handshake, Lightbulb, Target, ShieldCheck, Wrench } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { Card, IconBadge, PageHeader, Section, SectionHeading } from '../components/ui'

const values = [
  { icon: Handshake, title: 'Clear communication', text: 'Plain language, honest updates and no surprises.' },
  { icon: ShieldCheck, title: 'Quality in the details', text: 'We test and refine until things work the way they should.' },
  { icon: Wrench, title: 'Practical thinking', text: 'We recommend what fits your needs, not what is trendy.' },
  { icon: Lightbulb, title: 'Continuous learning', text: 'We keep improving our skills and tools to serve clients better.' },
]

const different = [
  'Four founders who work directly on your project',
  'Technology chosen for your goals, not our habits',
  'Real projects shown with their real status',
  'Built for small businesses, startups and growing companies',
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="About"
        title="A software agency focused on practical, modern products."
        text="Auvexa Technologies is a software development agency delivering modern websites, e-commerce platforms, web applications and custom software for small businesses, startups, growing companies and entrepreneurs."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <IconBadge icon={Target} />
            <h2 className="mt-5 font-display text-xl font-bold lg:text-2xl">Our mission</h2>
            <p className="mt-3 text-base leading-relaxed text-muted lg:text-lg">
              To help businesses of every size use well-built software to work better, reach more customers and grow with confidence.
            </p>
          </Card>
          <Card>
            <IconBadge icon={Eye} />
            <h2 className="mt-5 font-display text-xl font-bold lg:text-2xl">Our vision</h2>
            <p className="mt-3 text-base leading-relaxed text-muted lg:text-lg">
              To be a trusted technology partner for ambitious businesses, known for dependable engineering and clear collaboration.
            </p>
          </Card>
        </div>
      </Section>
      <Section>
        <SectionHeading title="Our values" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <Card key={v.title}>
              <IconBadge icon={v.icon} />
              <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{v.text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title="What makes Auvexa different" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {different.map((d) => (
            <ScrollReveal as="li" key={d} className="flex gap-3 rounded-2xl border border-line bg-surface p-5 text-base text-ink/90 shadow-card">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
              {d}
            </ScrollReveal>
          ))}
        </ul>
      </Section>
    </section>
  )
}
