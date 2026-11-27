import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileWarning, ShieldAlert } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

type LegalLayoutProps = {
  eyebrow: string
  title: string
  intro: string
  updated: string
  children: ReactNode
}

export function LegalLayout({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: LegalLayoutProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-cream sm:pb-20 sm:pt-40">
        <div aria-hidden="true" className="grain absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-32 top-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.12),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        />

        <div className="container-luxe relative">
          <Reveal>
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/50 transition-colors hover:text-cream"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Zur Startseite
            </Link>

            <div className="mt-10 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">
                {eyebrow}
              </p>
            </div>

            <h1 className="mt-5 font-display text-[3.2rem] leading-[0.95] tracking-[-0.03em] text-cream sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-cream/60">
              {intro}
            </p>
            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light/70">
              Stand: {updated}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-luxe">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <div className="border border-gold/40 bg-cream-2 p-5">
                  <div className="flex items-center gap-2 text-gold-deep">
                    <FileWarning className="size-4" aria-hidden="true" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em]">
                      Entwurfshinweis
                    </p>
                  </div>
                  <p className="mt-3 text-[12px] leading-relaxed text-stone">
                    Dieser Rechtstext enthält Platzhalter. Er muss vor der
                    Veröffentlichung durch die tatsächlichen Firmenangaben
                    ergänzt und rechtlich geprüft werden.
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border border-ink/10 p-4">
                  <ShieldAlert
                    className="mt-px size-4 shrink-0 text-stone/70"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] leading-relaxed text-stone/75">
                    Keine Rechtsberatung. Die Angaben dienen als
                    strukturierte Vorlage.
                  </p>
                </div>

                <Link
                  to="/"
                  className="group mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:text-gold-deep"
                >
                  <ArrowLeft
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Zurück zur Website
                </Link>
              </div>
            </aside>

            <article className="legal-prose max-w-3xl lg:col-span-9">
              {children}
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
