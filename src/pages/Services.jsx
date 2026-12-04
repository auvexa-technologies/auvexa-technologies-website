import ServiceCard from "../components/ServiceCard";
import { PageHeader, Section } from "../components/ui";
import { services } from "../data/site";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Our Services"
        title="Our"
        accent="Services"
        text="Five focused services, each built with modern technology and shaped around your business goals."
      />

      <Section className="pt-6 lg:pt-8">
        <div className="grid grid-cols-1 gap-x-2 gap-y-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-2 lg:gap-y-5">
          {services.map((s, index) => (
            <div
              key={s.title}
              className={`w-full sm:col-span-1 lg:col-span-2 ${
                index === 3
                  ? "lg:col-start-2"
                  : index === 4
                    ? "lg:col-start-4"
                    : ""
              }`}
            >
              <ServiceCard service={s} />
            </div>
          ))}
        </div>
      </Section>
    </section>
  );
}
