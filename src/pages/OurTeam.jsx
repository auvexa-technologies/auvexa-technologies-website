import { Crown, Github, Linkedin, Mail, UserRound, Users } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { PageHeader, Section } from '../components/ui'
import { founders } from '../data/site'
import { getImage } from '../lib/images'

function SocialIcon({ icon: Icon, href, label }) {
  const cls = 'inline-flex size-10 items-center justify-center rounded-xl border border-line bg-bg text-ink transition-colors'
  if (!href) {
    return (
      <span aria-disabled="true" title={`${label} link to be added`} className={`${cls} cursor-not-allowed opacity-40`}>
        <Icon size={18} aria-hidden="true" />
      </span>
    )
  }
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className={`${cls} hover:border-brand hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-light`}
    >
      <Icon size={18} aria-hidden="true" />
    </a>
  )
}

function FounderCard({ founder, featured }) {
  const { name, badge, role, bio, photo, linkedin, github, email } = founder
  const src = getImage(photo) // team/founder-N: add the photo to src/assets/images/team/
  return (
    <ScrollReveal className="h-full">
      <article
        className={`group flex h-full flex-col rounded-3xl border bg-surface p-4 text-center shadow-card transition-[border-color,box-shadow] hover:border-brand hover:shadow-glow sm:p-5 ${
          featured ? 'border-brand shadow-glow' : 'border-brand/30'
        }`}
      >
        <div className="relative">
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-slot ring-1 ring-inset ring-line">
            {src ? (
              <img src={src} alt={`Portrait of ${name}, co-founder`} loading="lazy" decoding="async" className="size-full object-cover object-top" />
            ) : (
              <div role="img" aria-label={`Photo of ${name} to be added`} className="flex size-full items-center justify-center bg-linear-to-b from-brand/15 to-transparent text-brand/50">
                <UserRound size={96} strokeWidth={1.25} aria-hidden="true" />
              </div>
            )}
          </div>
          <span className="absolute -bottom-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-sm font-semibold text-on-brand shadow-md">
            <Crown size={14} aria-hidden="true" />
            {badge}
          </span>
        </div>
        <h2 className="mt-9 font-display text-2xl font-bold">{name}</h2>
        <p className="mt-1 text-base font-medium text-brand-light">{role}</p>
        <p className="mt-3 text-base leading-relaxed text-muted">{bio}</p>
        <div className="mt-auto flex justify-center gap-2.5 pt-6">
          <SocialIcon icon={Linkedin} href={linkedin} label={`${name} on LinkedIn`} />
          <SocialIcon icon={Github} href={github} label={`${name} on GitHub`} />
          <SocialIcon icon={Mail} href={email} label={`Email ${name}`} />
        </div>
      </article>
    </ScrollReveal>
  )
}

export default function OurTeam() {
  return (
    <section id="team" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Our Team"
        icon={Users}
        title="Meet Our"
        accent="Founders"
        text="A team of four passionate builders, committed to turning ideas into impactful digital solutions."
      />
      <Section className="pt-8 lg:pt-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {founders.map((f, i) => <FounderCard key={f.name} founder={f} featured={i === 0} />)}
        </div>
      </Section>
    </section>
  )
}
