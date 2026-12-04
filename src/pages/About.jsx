
import { Eye, Handshake, Lightbulb, Target, ShieldCheck, Wrench } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { Card, IconBadge, PageHeader, Section, SectionHeading } from '../components/ui'

const values = [
  {
    icon: Handshake,
    title: 'Clear communication',
    text: 'We believe in honest conversations, regular updates and complete transparency throughout every project.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality in the details',
    text: 'We focus on clean implementation, careful testing and reliable results in every solution.',
  },
  {
    icon: Wrench,
    title: 'Practical thinking',
    text: 'We recommend technologies and solutions based on your business goals, needs and budget.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous learning',
    text: 'We continuously improve our skills and explore better ways to deliver value to our clients.',
  },
]

const different = [
  'Direct collaboration with our founding team throughout your project',
  'Technology decisions based on your business requirements and goals',
  'Transparent project showcases with accurate development status',
  'Digital solutions designed for small businesses, startups and growing companies',
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-[72px] lg:scroll-mt-20">
      {/* About Introduction */}
      <PageHeader
        badge="About"
        title="Building digital solutions that move businesses forward."
        text="Auvexa Technologies is an emerging software development company creating modern websites, e-commerce platforms, web applications and custom digital solutions. We help small businesses, startups and growing companies turn ideas into practical digital experiences through thoughtful design and reliable technology."
      />

      {/* Mission and Vision */}
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="bg-gradient-to-br from-violet-700/[0.75] to-white/[0.25]">
            <IconBadge icon={Target} />
            <h2 className="mt-5 font-display text-xl font-bold lg:text-2xl">
              Our mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted lg:text-lg">
              To empower businesses with high-quality, affordable and innovative
              digital solutions that simplify operations, improve customer
              experiences and support sustainable growth.
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-violet-700/[0.75] to-white/[0.25]">
            <IconBadge icon={Eye} />
            <h2 className="mt-5 font-display text-xl font-bold lg:text-2xl">
              Our vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted lg:text-lg">
              To become a globally recognised technology company, starting in
              India, by delivering impactful digital products and building
              lasting partnerships with businesses.
            </p>
          </Card>
        </div>
      </Section>

      {/* Our Values */}
      <Section>
        <SectionHeading title="Our values" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <Card key={v.title} className="border-l-4 border-l-violet-500">
              <IconBadge icon={v.icon} />

              <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>

              <p className="mt-3 text-base leading-relaxed text-muted">
                {v.text}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* What Makes Auvexa Different */}
      <Section>
        <SectionHeading title="What makes Auvexa different" />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {different.map((d) => (
            <ScrollReveal
              as="li"
              key={d}
              className="group flex h-full items-start gap-3 rounded-2xl border border-line border-l-4 border-violet-500 bg-surface p-5 text-base text-ink shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
              />
              {d}
            </ScrollReveal>
          ))}
        </ul>
      </Section>
    </section>
  );
}
