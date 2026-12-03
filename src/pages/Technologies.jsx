import { Database, Monitor, Server, Wrench } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import TechLogo from '../components/TechLogo'
import { PageHeader, Section } from '../components/ui'
import { allTech, techCategories } from '../data/site'

/* Each category gets its own icon and a subtle accent colour (used only for small details). */
const CATEGORY_STYLE = {
  Frontend: { icon: Monitor, accent: '#9565ff' },
  Backend: { icon: Server, accent: '#38bdf8' },
  Database: { icon: Database, accent: '#34d399' },
  Tools: { icon: Wrench, accent: '#f59e0b' },
}

function CategoryCard({ category }) {
  const { icon: Icon, accent } = CATEGORY_STYLE[category.title]
  return (
    <ScrollReveal className="h-full">
      <article
        style={{ '--accent': accent }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-(--accent)/50 hover:shadow-[0_20px_44px_-22px_var(--accent)] sm:p-7"
      >
        {/* accent line along the top edge */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--accent) via-(--accent)/40 to-transparent" />
        {/* large faint category icon in the corner fills spare space on shorter cards */}
        <Icon aria-hidden="true" strokeWidth={1} className="pointer-events-none absolute -bottom-6 -right-6 size-36 text-(--accent) opacity-[0.07] transition-opacity duration-300 group-hover:opacity-[0.13]" />

        <header className="relative flex items-center gap-4 border-b border-line pb-5">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--accent)/14 text-(--accent) ring-1 ring-inset ring-(--accent)/25">
            <Icon size={24} aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold lg:text-2xl">{category.title}</h2>
        </header>

        <ul className="relative mt-5 grid grid-cols-2 content-start gap-3">
          {category.items.map((name) => (
            <li
              key={name}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-bg/60 px-2 py-4 text-center transition-colors duration-200 hover:border-(--accent)/50 hover:bg-(--accent)/10"
            >
              <TechLogo name={name} className="size-8" />
              <span className="text-sm font-medium leading-tight">{name}</span>
            </li>
          ))}
        </ul>
      </article>
    </ScrollReveal>
  )
}

/* Marquee: unchanged. The list is rendered twice so the -50% loop has no gap; it pauses on hover. */
function MarqueeList({ hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pr-4">
      {allTech.map((name) => (
        <li key={name} className="inline-flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-card">
          <TechLogo name={name} className="size-7" />
          <span className="whitespace-nowrap text-[0.9375rem] font-medium">{name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Technologies() {
  return (
    <section id="technologies" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Technologies"
        title="Technologies"
        text="The languages, frameworks and tools we use to build reliable products."
      />
      <Section className="pt-6 lg:pt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((c) => (
            <CategoryCard key={c.title} category={c} />
          ))}
        </div>

        <div
          className="marquee mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
          role="region"
          aria-label="Technologies we use"
        >
          <div className="marquee-track flex w-max">
            <MarqueeList />
            <MarqueeList hidden />
          </div>
        </div>
      </Section>
    </section>
  )
}
