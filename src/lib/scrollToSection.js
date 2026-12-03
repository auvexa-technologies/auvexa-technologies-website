/** '/about' -> 'about', '/' -> 'home'. Keeps the existing link paths working as section ids. */
export function idFromPath(path) {
  return path === '/' ? 'home' : path.replace(/^\//, '')
}

/** Smooth-scrolls to a section without reloading or changing route. */
export function scrollToSection(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = reduce ? 'auto' : 'smooth'
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior })
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
  }
  window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
}
