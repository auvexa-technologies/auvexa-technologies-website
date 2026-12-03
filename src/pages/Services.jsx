import ServiceCard from '../components/ServiceCard'
import { PageHeader, Section } from '../components/ui'
import { services } from '../data/site'

export default function Services() {
  return (
    <section id="services" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Our Services"
        title="Our"
        accent="Services"
        text="Four focused services, each built with a modern stack and shaped around your business goals."
      />
      <Section className="pt-6 lg:pt-8">
        {/* Two columns on desktop (2 rows x 2 cards), one column on mobile */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map((s) => <ServiceCard key={s.title} service={s} />)}
        </div>
      </Section>
    </section>
  )
}
