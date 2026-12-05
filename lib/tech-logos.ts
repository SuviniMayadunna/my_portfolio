const lightLogos = new Set([
  "nextdotjs",
  "express",
  "github",
  "resend",
  "dbeaver",
  "microsoftsqlserver",
])

export function techLogoUrl(slug: string) {
  const lightColor = lightLogos.has(slug) ? "/f1f5f9" : ""
  return `https://cdn.simpleicons.org/${slug}${lightColor}`
}

export function techLogoFallback(name: string) {
  const words = name.match(/[A-Za-z0-9]+/g) ?? ["?"]
  const initials = (words.length > 1
    ? words.slice(0, 3).map((word) => word[0]).join("")
    : words[0].slice(0, 2)
  ).toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#c02678"/><text x="32" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-size="${initials.length > 2 ? 19 : 25}" font-weight="700" fill="#fff">${initials}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
