import type { MouseEvent, SVGProps } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { siteConfig } from '@/config/site'
import { services } from '@/data/services'
import { requestService } from '@/lib/inquiry'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'
import { Logo } from '@/components/ui/Logo'

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.45-4.92 8.45-9.94Z" />
    </svg>
  )
}

export function Footer() {
  const goToSection = useSectionNavigation()

  const handleNav = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault()
    goToSection(hash)
  }

  const handleService = (
    event: MouseEvent<HTMLAnchorElement>,
    service: string,
  ) => {
    event.preventDefault()
    requestService(service)
    goToSection('kontakt')
  }

  const social = [
    {
      label: 'Instagram',
      href: siteConfig.social.instagram,
      icon: InstagramIcon,
    },
    {
      label: 'Facebook',
      href: siteConfig.social.facebook,
      icon: FacebookIcon,
    },
  ]

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-6 select-none font-display text-[18rem] leading-none text-cream/[0.025]"
      >
        ARAS
      </div>

      <div className="container-luxe relative py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link
              to="/"
              aria-label="ARAS Transport und Umzüge – zur Startseite"
              className="inline-flex"
            >
              <Logo className="h-20 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/55">
              Ihr Partner für Privat- und Firmenumzüge, Transporte,
              Paketlieferungen und Möbelmontage. Schnell. Sicher. Zuverlässig.
              Fair.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {social.map((item) => {
                const Icon = item.icon
                if (!item.href) {
                  return (
                    <span
                      key={item.label}
                      role="img"
                      aria-label={`${item.label} – Link wird ergänzt`}
                      title={`${item.label}-Link wird ergänzt`}
                      className="flex h-10 w-10 cursor-not-allowed items-center justify-center border border-cream/10 text-cream/30"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                  )
                }
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ARAS auf ${item.label}`}
                    className="flex h-10 w-10 items-center justify-center border border-cream/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold-light"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                )
              })}
              <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-cream/30">
                Social Media folgt
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.hash}>
                  <a
                    href={`/#${item.hash}`}
                    onClick={(event) => handleNav(event, item.hash)}
                    className="text-sm text-cream/55 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Leistungen
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="/#kontakt"
                    onClick={(event) => handleService(event, service.title)}
                    className="group inline-flex items-center gap-2 text-sm text-cream/55 transition-colors hover:text-cream"
                  >
                    {service.title}
                    <ArrowUpRight
                      className="size-3 text-gold/0 transition-all duration-300 group-hover:text-gold"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Kontakt
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/55">
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>{siteConfig.contact.phone.value}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>{siteConfig.contact.email.value}</span>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>
                  {siteConfig.contact.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>
                  {siteConfig.contact.hours.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} ARAS Transport und Umzüge. Alle Rechte
            vorbehalten.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/impressum"
              className="transition-colors hover:text-cream"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="transition-colors hover:text-cream"
            >
              Datenschutzerklärung
            </Link>
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                    .matches
                    ? 'auto'
                    : 'smooth',
                })
              }
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-cream"
            >
              Nach oben
              <ArrowUp
                className="size-3.5 text-gold/80 transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <p className="mt-5 max-w-4xl text-[10px] leading-relaxed text-cream/25">
          Hinweis: Diese Website ist ein Entwurf. Firmenangaben, Kontaktdaten,
          Social-Media-Links und Rechtstexte sind Platzhalter und müssen vor
          einer Veröffentlichung ergänzt und rechtlich geprüft werden.
        </p>
      </div>
    </footer>
  )
}
