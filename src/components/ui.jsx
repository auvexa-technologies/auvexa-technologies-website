import ScrollReveal from './ScrollReveal'
import { idFromPath, scrollToSection } from '../lib/scrollToSection'

/** In-page link: `to` is the old route path ('/about'); it now smooth-scrolls to that section. */
export function SectionLink({ to, children, onClick, ...rest }) {
  const id = idFromPath(to)
  const handleClick = (e) => {
    e.preventDefault()
    scrollToSection(id)
    onClick?.(e)
  }
  return (
    <a href={`#${id}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12 2xl:px-16 ${className}`}>
      {children}
    </div>
  )
}

export function Section({ children, alt = false, className = '' }) {
  return (
    <section className={`${alt ? 'bg-surface/60' : ''} py-12 sm:py-16 lg:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function PageHeader({ badge, icon: Icon, title, accent, text, align = 'center' }) {
  const center = align === 'center'
  return (
    <header className="pb-6 pt-14 sm:pt-16 lg:pb-10 lg:pt-20">
      <Container>
        <ScrollReveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand-light">
            {Icon && <Icon size={16} aria-hidden="true" />}
            {badge}
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl lg:text-[3.5rem]">
            {title}
            {accent && (
              <>
                {' '}
                <span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">{accent}</span>
              </>
            )}
          </h1>
          {text && <p className="mt-5 text-lg leading-relaxed text-muted lg:text-xl">{text}</p>}
        </ScrollReveal>
      </Container>
    </header>
  )
}

export function SectionHeading({ title, text, className = '' }) {
  return (
    <ScrollReveal className={`max-w-3xl ${className}`}>
      <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-5 text-base leading-relaxed text-muted lg:text-lg">{text}</p>}
    </ScrollReveal>
  )
}

export function ButtonLink({ to, variant = 'primary', className = '', children, ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-[0.9375rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light'
  const styles =
    variant === 'primary'
      ? 'bg-brand text-on-brand hover:bg-brand-light'
      : 'border border-line text-ink hover:border-brand/60 hover:bg-tint'
  return (
    <SectionLink to={to} className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </SectionLink>
  )
}

/** `natural` = height follows content (use in stacked columns). `accent` = purple border + glow on hover. */
export function Card({ children, className = '', natural = false, accent = false }) {
  const border = accent
    ? 'border-brand/30 hover:border-brand hover:shadow-glow'
    : 'border-line hover:border-brand/40'
  return (
    <ScrollReveal className={natural ? '' : 'h-full'}>
      <div className={`${natural ? '' : 'h-full'} rounded-2xl border ${border} bg-surface p-6 shadow-card transition-[border-color,box-shadow] sm:p-7 ${className}`}>
        {children}
      </div>
    </ScrollReveal>
  )
}

export function IconBadge({ icon: Icon }) {
  return (
    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand/12 text-brand-light">
      <Icon size={22} aria-hidden="true" />
    </span>
  )
}

export function Chip({ children }) {
  return (
    <span className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-brand-light">
      {children}
    </span>
  )
}

export function CTASection({ title = 'Have a project in mind?', text = 'Tell us what you want to build and we will get back to you by email.' }) {
  return (
    <Section>
      <ScrollReveal className="relative overflow-hidden rounded-2xl border border-brand/30 bg-surface px-6 py-14 text-center shadow-card sm:px-12 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[100px]" />
        <h2 className="relative font-display text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-base text-muted lg:text-lg">{text}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/contact">Let's Talk</ButtonLink>
          <ButtonLink to="/portfolio" variant="secondary">View our work</ButtonLink>
        </div>
      </ScrollReveal>
    </Section>
  )
}
