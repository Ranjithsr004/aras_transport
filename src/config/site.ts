/**
 * Central business configuration.
 *
 * IMPORTANT: All values marked with square brackets are placeholders.
 * Replace them with verified company information before publishing.
 */
export const siteConfig = {
  name: 'ARAS Transport und Umzüge',
  shortName: 'ARAS',
  legalName: '[Firmenname ergänzen]',
  tagline: 'Transport und Umzüge',
  url: 'https://www.aras-transport-umzuege.example',
  locale: 'de_DE',
  description:
    'ARAS Transport und Umzüge ist Ihr Partner für Privatumzüge, Firmenumzüge, Transporte, Paketlieferung und Möbelmontage. Schnell. Sicher. Zuverlässig. Fair.',
  serviceArea: 'Deutschland – genaue Region auf Anfrage',
  nav: [
    { label: 'Startseite', hash: 'startseite' },
    { label: 'Leistungen', hash: 'leistungen' },
    { label: 'Über uns', hash: 'ueber-uns' },
    { label: 'Galerie', hash: 'galerie' },
    { label: 'Kontakt', hash: 'kontakt' },
  ],
  contact: {
    phone: {
      label: 'Telefon',
      value: '[Telefonnummer ergänzen]',
      href: '',
    },
    email: {
      label: 'E-Mail',
      value: '[E-Mail-Adresse ergänzen]',
      href: '',
    },
    address: {
      label: 'Geschäftsadresse',
      lines: ['[Geschäftsadresse ergänzen]', '[PLZ, Ort ergänzen]'],
    },
    hours: {
      label: 'Erreichbarkeit',
      lines: ['[Geschäftszeiten ergänzen]'],
    },
  },
  social: {
    instagram: '',
    facebook: '',
  },
  legal: {
    updated: '[Datum ergänzen]',
    companyName: '[Firmenname ergänzen]',
    owner: '[Inhaber:in / Geschäftsführung ergänzen]',
    street: '[Straße und Hausnummer ergänzen]',
    city: '[PLZ und Ort ergänzen]',
    country: 'Deutschland',
    phone: '[Telefonnummer ergänzen]',
    email: '[E-Mail-Adresse ergänzen]',
    register: '[Handelsregister und Registergericht ergänzen, falls vorhanden]',
    vatId: '[Umsatzsteuer-ID gemäß § 27a UStG ergänzen, falls vorhanden]',
    responsible: '[Name und Anschrift der verantwortlichen Person ergänzen]',
    hosting: '[Hosting-Anbieter, Serverstandort und Auftragsverarbeitung ergänzen]',
    dpo: '[Datenschutzbeauftragte:n ergänzen, falls erforderlich]',
  },
  /**
   * Structured data is intentionally disabled until the business data has
   * been verified. Set this to true only after address, phone and legal
   * details are final.
   */
  verified: {
    businessData: false,
  },
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
} as const

export type SiteConfig = typeof siteConfig
