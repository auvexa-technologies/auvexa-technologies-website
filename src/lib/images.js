// Finds images in src/assets/images automatically, so a missing file never breaks the build.
// getImage('services/website-development') returns the file URL, or null if you have not added it yet.
const files = import.meta.glob('../assets/images/**/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
})

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.replace('../assets/images/', '').replace(/\.[^.]+$/, ''),
    url,
  ]),
)

export function getImage(name) {
  return byName[name] ?? null
}
