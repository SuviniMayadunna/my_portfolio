const lightLogos = new Set([
  "nextdotjs",
  "express",
  "github",
  "resend",
  "dbeaver",
  "microsoftsqlserver",
  "amazonwebservices",
])

const localLogos = new Set([
  "AWS",
  "CloudFormation",
  "Azure DevOps",
  "Liquibase",
  "Playwright",
  "Microsoft SQL Server",
])

const localMarks: Record<string, { color: string; drawing: string }> = {
  AWS: { color: "#f59e0b", drawing: '<path d="M14 38a10 10 0 0 1 2-19 14 14 0 0 1 26 3 8 8 0 0 1 0 16H14Z"/><path d="M19 45c8 5 19 5 27 0"/>' },
  CloudFormation: { color: "#f59e0b", drawing: '<path d="m32 10 19 11v22L32 54 13 43V21l19-11Z"/><path d="m13 21 19 11 19-11M32 32v22"/>' },
  "Azure DevOps": { color: "#38bdf8", drawing: '<path d="M14 17v30l14 7 22-4V14l-22-4-14 7Z"/><path d="m14 17 18 15 18-18M14 47l18-15 18 18"/><circle cx="14" cy="17" r="4"/><circle cx="32" cy="32" r="4"/><circle cx="50" cy="14" r="4"/><circle cx="50" cy="50" r="4"/>' },
  Liquibase: { color: "#60a5fa", drawing: '<path d="M32 8C24 19 17 27 17 37a15 15 0 0 0 30 0C47 27 40 19 32 8Z"/><path d="M25 39c1-5 4-8 9-10M25 45c4 2 9 2 13 0"/>' },
  Playwright: { color: "#4ade80", drawing: '<path d="m37 10 17 17M33 14l17 17M14 50l22-22 8 8-22 22H14v-8Z"/><path d="m35 16 13-6 6 6-6 13"/>' },
  "Microsoft SQL Server": { color: "#f87171", drawing: '<ellipse cx="32" cy="15" rx="18" ry="7"/><path d="M14 15v34c0 4 8 7 18 7s18-3 18-7V15M14 26c0 4 8 7 18 7s18-3 18-7M14 38c0 4 8 7 18 7s18-3 18-7"/>' },
}

export function techLogoUrl(slug: string) {
  const lightColor = lightLogos.has(slug) ? "/f1f5f9" : ""
  return `https://cdn.simpleicons.org/${slug}${lightColor}`
}

export function shouldUseLocalTechLogo(name: string) {
  return localLogos.has(name)
}

export function techLogoFallback(name: string) {
  const local = localMarks[name]
  if (local) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="${local.color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${local.drawing}</g></svg>`
    return `data:image/svg+xml,${encodeURIComponent(svg)}`
  }

  const words = name.match(/[A-Za-z0-9]+/g) ?? ["?"]
  const initials = (words.length > 1
    ? words.slice(0, 3).map((word) => word[0]).join("")
    : words[0].slice(0, 2)
  ).toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#c02678"/><text x="32" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-size="${initials.length > 2 ? 19 : 25}" font-weight="700" fill="#fff">${initials}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
