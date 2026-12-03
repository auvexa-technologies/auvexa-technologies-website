import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { navLinks, sectionIds } from '../data/site'
import useActiveSection from '../hooks/useActiveSection'
import { idFromPath } from '../lib/scrollToSection'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { ButtonLink, SectionLink } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const close = () => setOpen(false)

  const linkClass = (isActive) =>
    `rounded-lg px-2 py-2 text-[0.9375rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand-light 2xl:px-3 ${
      isActive ? 'bg-brand/15 text-brand-light' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 2xl:px-12 lg:h-20">
        <Logo onClick={close} />
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <SectionLink key={l.to} to={l.to} className={linkClass(active === idFromPath(l.to))} aria-current={active === idFromPath(l.to) ? 'true' : undefined}>
              {l.label}
            </SectionLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ButtonLink to="/contact" className="max-xl:hidden !py-2.5">
            Let's Talk <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-ink xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg px-5 pb-6 pt-3 sm:px-8 xl:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <SectionLink key={l.to} to={l.to} onClick={close} className={linkClass(active === idFromPath(l.to))} aria-current={active === idFromPath(l.to) ? 'true' : undefined}>
                {l.label}
              </SectionLink>
            ))}
          </div>
          <div className="mt-4">
            <ButtonLink to="/contact" onClick={close} className="w-full">
              Let's Talk <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  )
}
