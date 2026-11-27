import { siteConfig } from '@/config/site'

function isPlaceholder(value: string): boolean {
  return value.trim().startsWith('[')
}

/**
 * Returns LocalBusiness structured data only when the business details have
 * been explicitly verified. Placeholder values are never emitted.
 */
export function buildLocalBusinessJsonLd(): Record<string, unknown> | null {
  if (!siteConfig.verified.businessData) return null

  const { legal, contact } = siteConfig
  const hasAddress = !isPlaceholder(legal.street) && !isPlaceholder(legal.city)
  const hasPhone = Boolean(contact.phone.href)
  const hasEmail = Boolean(contact.email.href)

  return {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/og-image.jpg`,
    logo: `${siteConfig.url}/images/aras-logo.png`,
    ...(hasPhone ? { telephone: contact.phone.value } : {}),
    ...(hasEmail ? { email: contact.email.value } : {}),
    ...(hasAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: legal.street,
            addressLocality: legal.city,
            addressCountry: 'DE',
          },
        }
      : {}),
  }
}
