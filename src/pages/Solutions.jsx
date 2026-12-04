import SolutionCard from "../components/SolutionCard";
import { PageHeader, Section } from "../components/ui";
import { solutions } from "../data/site";

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        align="left"
        badge="Our Solutions"
        title="Solutions"
        text="Business-focused ways we apply our services, from a first launch to a fully custom platform."
      />

      <Section className="pt-6 lg:pt-8">
        <div className="grid grid-cols-1 gap-x-3 gap-y-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-x-3 lg:gap-y-5">
          {solutions.map((s, index) => {
            let position = "lg:col-span-2";

            // Center the two bottom cards on desktop
            if (index === 3) {
              position += " lg:col-start-2";
            }

            if (index === 4) {
              position += " lg:col-start-4";
            }

            // Center the fifth card on tablet
            if (index === 4) {
              position +=
                " md:col-span-2 md:w-1/2 md:justify-self-center lg:w-full";
            }

            return (
              <SolutionCard
                key={s.title}
                solution={s}
                className={`h-full w-full ${position}`}
              />
            );
          })}
        </div>
      </Section>
    </section>
  );
}
