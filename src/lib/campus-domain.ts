/**
 * Client-side mirror of the database's domain gate (app.email_domain and
 * app.domain_matches in the foundation migration). The database remains the
 * real gate; this only lets the UI answer instantly.
 */

export function emailDomain(email: string): string | null {
  const trimmed = email.trim()
  if (!/^[^@\s]+@[^@\s]+$/.test(trimmed)) return null
  return trimmed.split("@")[1]!.toLowerCase()
}

export function domainMatches(domain: string | null, campusDomain: string): boolean {
  if (!domain) return false
  return domain === campusDomain || (domain.length > campusDomain.length + 1 && domain.endsWith(`.${campusDomain}`))
}

export function emailBelongsTo(email: string, campusDomains: readonly string[]): boolean {
  const domain = emailDomain(email)
  return campusDomains.some((d) => domainMatches(domain, d))
}
