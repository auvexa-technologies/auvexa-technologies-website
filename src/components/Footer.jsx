import { Mail } from 'lucide-react'
import { EMAIL, navLinks, services } from '../data/site'
import Logo from './Logo'
import { Container, SectionLink } from './ui'

const linkCls = 'text-[0.9375rem] text-muted transition-colors hover:text-ink'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:py-16">
        <div>
          <Logo className="h-9" />
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
            A software development agency building modern websites, e-commerce platforms, web applications and custom software.
          </p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-base font-semibold">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.to}><SectionLink to={l.to} className={linkCls}>{l.label}</SectionLink></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="font-display text-base font-semibold">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.title}><SectionLink to="/services" className={linkCls}>{s.title}</SectionLink></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-base font-semibold">Contact</h2>
          <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex items-center gap-2 break-all text-[0.9375rem] text-muted transition-colors hover:text-ink">
            <Mail size={16} aria-hidden="true" className="shrink-0 text-brand-light" />
            {EMAIL}
          </a>
        </div>
      </Container>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} Auvexa Technologies. All rights reserved.
      </div>
    </footer>
  )
}
