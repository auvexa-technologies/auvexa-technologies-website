import { Github } from 'lucide-react'

// Simplified brand marks drawn as inline SVG (no network needed). To use official artwork, swap an entry for an <img>.
const T = (props) => <text textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" {...props} />

const logos = {
  HTML: ['0 0 32 32', <><path d="M5 3h22l-2 22-9 4-9-4z" fill="#E34F26" /><path d="M16 5.5v21.7l7.3-2.6L25 5.5z" fill="#EF652A" /><T x="16" y="20" fontSize="11" fill="#fff">5</T></>],
  CSS: ['0 0 32 32', <><path d="M5 3h22l-2 22-9 4-9-4z" fill="#1572B6" /><path d="M16 5.5v21.7l7.3-2.6L25 5.5z" fill="#33A9DC" /><T x="16" y="20" fontSize="11" fill="#fff">3</T></>],
  JavaScript: ['0 0 32 32', <><rect x="3" y="3" width="26" height="26" rx="3" fill="#F7DF1E" /><T x="22" y="26" fontSize="12" fill="#111">JS</T></>],
  React: ['0 0 32 32', <g fill="none" stroke="#61DAFB" strokeWidth="1.6"><circle cx="16" cy="16" r="2.4" fill="#61DAFB" stroke="none" /><ellipse cx="16" cy="16" rx="12.5" ry="4.8" /><ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)" /><ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)" /></g>],
  'Tailwind CSS': ['0 0 24 24', <path fill="#38BDF8" d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.200 4.200-1.800.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.800 12 4.800zM6 12c-3.200 0-5.200 1.600-6 4.800 1.200-1.600 2.600-2.200 4.200-1.800.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.200 12 19.200c3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12z" />],
  'Node.js': ['0 0 32 32', <><path d="M16 3l11 6.300v13.400L16 29 5 22.700V9.300z" fill="#5FA04E" /><T x="16" y="20" fontSize="9" fill="#fff">JS</T></>],
  'Express.js': ['0 0 32 32', <T x="16" y="22" fontSize="17" fill="currentColor" fontStyle="italic">ex</T>],
  Java: ['0 0 32 32', <><path d="M14 3c3 3-3 4 0 8" fill="none" stroke="#E76F00" strokeWidth="1.8" strokeLinecap="round" /><path d="M7 15h14v5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z" fill="#5382A1" /><path d="M21 16h2a3 3 0 0 1 0 6h-2" fill="none" stroke="#5382A1" strokeWidth="2" /><path d="M6 28.500h17" stroke="#E76F00" strokeWidth="2" strokeLinecap="round" /></>],
  'Spring Boot': ['0 0 32 32', <><circle cx="16" cy="16" r="13" fill="#6DB33F" /><path d="M22.500 9c-8 0-11.500 4.500-11.500 10 0 1.800.9 2.800 2.600 2.800 5.400 0 8.900-5.400 8.900-12.800z" fill="#fff" /></>],
  MongoDB: ['0 0 32 32', <path d="M16 2.500c2.600 3.600 5.200 6.700 5.200 11.500 0 4.200-2.100 7.300-4.500 9.600V29.500h-1.400v-5.900C13 21.300 10.800 18.200 10.800 14c0-4.800 2.600-7.900 5.200-11.500z" fill="#47A248" />],
  MySQL: ['0 0 32 32', <><rect x="2" y="6" width="28" height="20" rx="5" fill="#00758F" /><T x="10" y="20" fontSize="9" fill="#fff">My</T><T x="22.500" y="20" fontSize="9" fill="#F29111">SQL</T></>],
  Git: ['0 0 32 32', <><rect x="5.500" y="5.500" width="21" height="21" rx="3" transform="rotate(45 16 16)" fill="#F05032" /><g stroke="#fff" strokeWidth="1.800"><path d="M16 10v12M16 15.500h5" fill="none" /></g><g fill="#fff"><circle cx="16" cy="10" r="2.200" /><circle cx="16" cy="22" r="2.200" /><circle cx="21" cy="15.500" r="2.200" /></g></>],
  Postman: ['0 0 32 32', <><circle cx="16" cy="16" r="13" fill="#FF6C37" /><path d="M10.500 21.500l9-9m0 0l-.8 5m.8-5l-5 .8" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></>],
  Vite: ['0 0 32 32', <><path d="M29 5L16.500 28.500 3 5l13 2.500z" fill="#8F6BFF" /><path d="M21 3l-9 13h6l-2 10 10-14h-6z" fill="#FFD62E" /></>],
}

export default function TechLogo({ name, className = 'size-7' }) {
  if (name === 'GitHub') return <Github className={className} role="img" aria-label="GitHub" />
  const entry = logos[name]
  if (!entry) return null
  const [viewBox, shapes] = entry
  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={name} xmlns="http://www.w3.org/2000/svg">
      {shapes}
    </svg>
  )
}
