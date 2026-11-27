import { ArrowUpRight, Check } from 'lucide-react'
import { images } from '@/data/images'
import { ButtonLink } from '@/components/ui/Button'
import { Parallax } from '@/components/ui/Parallax'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SmartImage } from '@/components/ui/SmartImage'

const brandValues = ['Schnell', 'Sicher', 'Zuverlässig', 'Fair']

export function About() {
  return (
    <section
      id="ueber-uns"
      aria-labelledby="about-title"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/4 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.09),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream/10 to-transparent"
      />

      <div className="container-luxe relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6" y={34}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/40 sm:-left-4 sm:-top-4"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/40 sm:-bottom-4 sm:-right-4"
              />
              <Parallax className="aspect-[4/3] w-full">
                <SmartImage
                  image={images.about}
                  alt="Mitarbeiter von ARAS tragen ein Sofa in ein helles Wohnhaus."
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </Parallax>

              <div className="absolute -bottom-9 right-4 hidden w-60 border border-gold/30 bg-ink/95 p-5 shadow-2xl backdrop-blur-sm sm:block lg:-right-8">
                <p className="font-display text-[1.35rem] italic leading-snug text-cream">
                  „Wir bewegen, was Ihnen wichtig ist.“
                </p>
                <div className="mt-4 h-px w-10 bg-gold" />
                <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-light/80">
                  ARAS Transport und Umzüge
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:border-l lg:border-cream/10 lg:pl-12">
            <Reveal>
              <SectionHeader
                tone="dark"
                eyebrow="03 — Über uns"
                id="about-title"
                title={
                  <>
                    ARAS – Ihr Partner für{' '}
                    <span className="gold-text italic">zuverlässige</span>{' '}
                    Transporte und Umzüge
                  </>
                }
                titleClassName="text-[2.35rem] sm:text-[3.1rem] lg:text-[3.65rem]"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-cream/65">
                <p>
                  Ein Umzug oder Transport erfordert Vertrauen, Organisation und
                  Sorgfalt. Bei ARAS Transport und Umzüge stehen Ihre Wünsche
                  und ein zuverlässiger Ablauf im Mittelpunkt.
                </p>
                <p>
                  Ob privater Umzug, gewerblicher Transport oder Möbelmontage –
                  wir bieten Ihnen passende Lösungen und kümmern uns um Ihre
                  Anliegen mit Engagement und Professionalität.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-cream/10 py-5 sm:grid-cols-4">
                {brandValues.map((value) => (
                  <span
                    key={value}
                    className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/60"
                  >
                    <Check className="size-3.5 text-gold" aria-hidden="true" />
                    {value}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <ButtonLink to="/#kontakt" variant="light">
                  Kontaktieren Sie uns
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
