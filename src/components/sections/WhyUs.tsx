import {
  ArrowUpRight,
  BadgeCheck,
  ReceiptText,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { images } from '@/data/images'
import { ButtonLink } from '@/components/ui/Button'
import { Parallax } from '@/components/ui/Parallax'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SmartImage } from '@/components/ui/SmartImage'

const reasons = [
  {
    title: 'Zuverlässigkeit',
    description:
      'Wir legen Wert auf eine sorgfältige Planung und zuverlässige Durchführung.',
    icon: BadgeCheck,
  },
  {
    title: 'Sicherheit',
    description: 'Ihre Möbel und Gegenstände werden mit Sorgfalt behandelt.',
    icon: ShieldCheck,
  },
  {
    title: 'Flexibilität',
    description:
      'Individuelle Lösungen für unterschiedliche Transport- und Umzugsanforderungen.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Transparenz',
    description:
      'Klare Kommunikation und nachvollziehbare Angebote.',
    icon: ReceiptText,
  },
]

export function WhyUs() {
  return (
    <section
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="container-luxe">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              id="why-title"
              eyebrow="04 — Vertrauen"
              title={
                <>
                  Warum <span className="gold-text italic">ARAS?</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-stone">
              Vertrauen entsteht durch Sorgfalt. Wir planen jeden Schritt,
              kommunizieren klar und behandeln Ihre Möbel und Gegenstände mit
              Respekt.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const Icon = reason.icon
                return (
                  <Reveal key={reason.title} delay={index * 0.08} y={20}>
                    <div className="group border-t border-ink/15 pt-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/50 text-gold-deep transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                          <Icon
                            className="size-5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                        <h3 className="font-display text-2xl leading-none text-ink">
                          {reason.title}
                        </h3>
                      </div>
                      <p className="mt-3.5 text-[13px] leading-relaxed text-stone">
                        {reason.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-5 border-t border-ink/15 pt-7">
              <ButtonLink to="/#kontakt">
                Jetzt unverbindlich anfragen
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <p className="max-w-[200px] text-[10px] uppercase leading-relaxed tracking-[0.14em] text-stone">
                Wir besprechen Ihr Vorhaben und finden die passende Lösung.
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.1} y={34}>
            <div className="relative lg:pl-5">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 bottom-10 left-2 border border-gold/30 sm:-right-4 sm:-top-4 lg:left-1"
              />
              <Parallax className="aspect-[4/5] w-full">
                <SmartImage
                  image={images.why}
                  alt="Freundlicher Mitarbeiter von ARAS übergibt ein Paket vor einem Wohnhaus."
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-full w-full object-cover object-[58%_center]"
                />
              </Parallax>
              <div className="absolute bottom-5 left-5 right-5 border border-gold/40 bg-ink/95 p-5 backdrop-blur-sm sm:left-8 sm:right-8">
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                  Unser Anspruch
                </p>
                <p className="mt-2 font-display text-[1.6rem] leading-[1.05] text-cream">
                  Schnell. Sicher.
                  <br />
                  <span className="gold-text italic">Zuverlässig. Fair.</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
