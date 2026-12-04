import { Compass, Gauge, MessagesSquare, Sprout } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import {
  ButtonLink,
  Container,
  CTASection,
  IconBadge,
  Section,
  SectionHeading,
} from "../components/ui";

const reasons = [
  {
    icon: Compass,
    title: "Business-first thinking",
    text: "We understand your business goals first and choose the right technology to deliver practical solutions.",
  },
  {
    icon: Gauge,
    title: "Modern, reliable technology",
    text: "We use modern frameworks, reliable tools and scalable architectures to build maintainable digital products.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    text: "Stay informed at every stage with transparent updates and direct communication with our development team.",
  },
  {
    icon: Sprout,
    title: "Built for growth",
    text: "We build flexible, scalable solutions that can evolve as your business grows.",
  },
];

/* The editor stays dark in both themes, like a real code editor. */
function CodeWindow() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-brand/20 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#11111b] shadow-[0_0_60px_-20px_rgba(149,101,255,0.6)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-xs text-[#a09caf]">Storefront.jsx</span>
        </div>
        <pre
          className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-[#a09caf] lg:text-sm"
          aria-hidden="true"
        >
          {`export default function Storefront() {
  const products = useProducts()

  return (
    <Catalogue items={products}>
      <Search />
      <CategoryFilter />
      <Checkout provider="razorpay" />
    </Catalogue>
  )
}`}
        </pre>
        <div className="grid grid-cols-3 gap-px border-t border-white/10 bg-white/10 text-center text-xs">
          {["Frontend", "Backend", "Database"].map((l) => (
            <div
              key={l}
              className="bg-[#11111b] py-3 font-medium text-[#b69aff]"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div id="home">
      <section className="relative">
        <Container className="relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28 xl:gap-20">
          <ScrollReveal>
            <h1 className="font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              Building Digital Experiences That Move Businesses Forward.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted lg:text-xl">
              We design and develop modern digital solutions that help
              businesses innovate, scale and succeed in a connected world.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/portfolio">Explore Our Work</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Let's Talk
              </ButtonLink>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <CodeWindow />
          </ScrollReveal>
        </Container>
      </section>

      <Section>
        <SectionHeading title="Why choose Auvexa" />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <ScrollReveal key={r.title} className="flex gap-5 lg:flex-col">
              <IconBadge icon={r.icon} />
              <div>
                <h3 className="font-display text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {r.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </div>
  );
}
