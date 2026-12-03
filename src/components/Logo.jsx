import { SectionLink } from './ui'
// Original Auvexa logo. Replace the file to update it; never recolour it.
import logo from '../assets/images/brand/auvexa-logo.png'

/* The logo has white lettering, so in light mode it sits on a dark rounded badge to stay readable. */
export default function Logo({ className = 'h-8 sm:h-9 lg:h-10', onClick }) {
  return (
    <SectionLink
      to="/"
      onClick={onClick}
      aria-label="Auvexa Technologies home"
      className="inline-flex items-center rounded-xl px-3 py-1.5 transition-colors light:bg-[#0c0b16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
    >
      <img src={logo} alt="Auvexa Technologies" width="1722" height="427" className={`${className} w-auto object-contain`} />
    </SectionLink>
  )
}
