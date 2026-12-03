import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

/** Sun = light mode, Moon = dark mode. Accessible switch; choice is saved by ThemeProvider. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const Active = dark ? Moon : Sun

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`relative inline-flex h-10 w-[76px] shrink-0 items-center justify-between rounded-full border border-line bg-tint px-[11px] text-muted transition-colors hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light ${className}`}
    >
      <Sun size={16} aria-hidden="true" />
      <Moon size={16} aria-hidden="true" />
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 flex size-8 items-center justify-center rounded-full bg-brand text-on-brand shadow-md transition-transform duration-300 ${dark ? 'translate-x-[34px]' : 'translate-x-0'}`}
      >
        <Active size={16} />
      </span>
    </button>
  )
}
