import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { ButtonLink } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Seite nicht gefunden – ARAS Transport und Umzüge"
        description="Die aufgerufene Seite wurde nicht gefunden. Kehren Sie zur Startseite von ARAS Transport und Umzüge zurück."
        path="/404"
        noindex
      />

      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pb-20 pt-32 text-cream">
        <div aria-hidden="true" className="grain absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.12),transparent_65%)]"
        />
        <div className="container-luxe relative">
          <p className="font-display text-[8rem] leading-none text-cream/[0.08] sm:text-[12rem]">
            404
          </p>
          <div className="-mt-6 flex items-center gap-3 sm:-mt-10">
            <span className="h-px w-9 bg-gold" aria-hidden="true" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">
              Seite nicht gefunden
            </p>
          </div>
          <h1 className="mt-5 max-w-2xl font-display text-[2.8rem] leading-[0.98] tracking-[-0.025em] text-cream sm:text-5xl lg:text-6xl">
            Diese Seite konnten wir nicht{' '}
            <span className="gold-text italic">finden.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-cream/60">
            Vielleicht hat sich die Adresse geändert. Kehren Sie zur Startseite
            zurück oder kontaktieren Sie uns direkt – wir helfen gerne weiter.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink to="/" size="lg">
              Zur Startseite
              <ArrowLeft className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#kontakt" variant="outline" size="lg">
              Kontakt aufnehmen
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-2.5 border-t border-cream/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-cream/35">
            <Compass className="size-3.5 text-gold/70" aria-hidden="true" />
            <Link to="/" className="transition-colors hover:text-cream">
              ARAS Transport und Umzüge
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
