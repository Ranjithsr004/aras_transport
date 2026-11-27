import type { MouseEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { additionalServices, services, type Service } from '@/data/services'
import { requestService } from '@/lib/inquiry'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SmartImage } from '@/components/ui/SmartImage'

function ServiceLink({
  service,
  tone = 'light',
}: {
  service: Service
  tone?: 'light' | 'dark'
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    requestService(service.title)
    document.getElementById('kontakt')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', '/#kontakt')
  }

  return (
    <a
      href="/#kontakt"
      onClick={handleClick}
      className={cn(
        'group/link inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors',
        tone === 'dark'
          ? 'text-gold-light hover:text-cream'
          : 'text-gold-deep hover:text-ink',
      )}
    >
      Mehr erfahren
      <ArrowUpRight
        className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  )
}

function FeatureCard({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <article className="group relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden bg-ink p-6 text-cream sm:p-8 lg:min-h-[620px] lg:p-10">
      <SmartImage
        image={service.image}
        alt={service.imageAlt}
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover object-[58%_center] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-display text-5xl leading-none text-cream/25">
          {service.number}
        </span>
        <span className="flex h-12 w-12 items-center justify-center border border-gold/50 bg-ink/25 text-gold backdrop-blur-sm">
          <Icon className="size-5" strokeWidth={1.4} aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-24 max-w-xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-gold-light">
          Privat &amp; Gewerbe
        </p>
        <h3 className="mt-3 font-display text-4xl leading-none text-cream sm:text-5xl">
          {service.title}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65 sm:text-[15px]">
          {service.description}
        </p>
        <div className="mt-7 flex items-center justify-between border-t border-cream/15 pt-5">
          <ServiceLink service={service} tone="dark" />
          <span
            aria-hidden="true"
            className="h-px w-16 origin-right scale-x-50 bg-gold/70 transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>
      </div>
    </article>
  )
}

function StandardCard({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-cream transition-colors duration-500 hover:border-gold/40">
      <div
        className={cn(
          'relative overflow-hidden bg-ink/5',
          service.imageAspect ?? 'aspect-[16/10]',
        )}
      >
        <SmartImage
          image={service.image}
          alt={service.imageAlt}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
        />
        <span className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center border border-cream/25 bg-ink/55 px-2 font-display text-base text-cream backdrop-blur-sm">
          {service.number}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center border border-gold/50 bg-ink/80 text-gold backdrop-blur-sm">
          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl leading-tight text-ink sm:text-[1.7rem]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-[13px] leading-relaxed text-stone">
          {service.description}
        </p>
        <div className="mt-auto pt-6">
          <ServiceLink service={service} />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </article>
  )
}

export function Services() {
  const handleAdditional = (
    event: MouseEvent<HTMLAnchorElement>,
    title: string,
  ) => {
    event.preventDefault()
    requestService(title)
    document.getElementById('kontakt')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', '/#kontakt')
  }

  return (
    <section
      id="leistungen"
      aria-labelledby="services-title"
      className="scroll-mt-24 bg-cream-2 py-20 sm:py-24 lg:py-32"
    >
      <div className="container-luxe">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              id="services-title"
              eyebrow="02 — Leistungen"
              title={
                <>
                  Unsere <span className="gold-text italic">Leistungen</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-stone">
              Alles aus einer Hand – professionelle Lösungen rund um Umzüge und
              Transporte.
            </p>
            <a
              href="/#kontakt"
              onClick={(event) => handleAdditional(event, 'Sonstiges / Allgemeine Anfrage')}
              className="group mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:text-gold-deep"
            >
              Individuelle Beratung anfragen
              <ArrowUpRight
                className="size-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          <Reveal
            className="md:col-span-2 lg:col-span-7 lg:row-span-2"
            y={32}
          >
            <FeatureCard service={services[0]} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08} y={32}>
            <StandardCard service={services[1]} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.14} y={32}>
            <StandardCard service={services[2]} />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.08} y={32}>
            <StandardCard service={services[3]} />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.14} y={32}>
            <StandardCard service={services[4]} />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.2} y={32}>
            <StandardCard service={services[5]} />
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="mt-6 border border-ink/10 bg-cream px-6 py-7 sm:px-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid gap-6 sm:grid-cols-2 lg:flex-1 lg:gap-10">
              {additionalServices.map((service) => {
                const Icon = service.icon
                return (
                  <a
                    key={service.id}
                    href="/#kontakt"
                    onClick={(event) => handleAdditional(event, service.title)}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 text-gold-deep transition-colors group-hover:bg-gold group-hover:text-ink">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-xl leading-tight text-ink">
                        {service.title}
                      </span>
                      <span className="mt-1 block max-w-xs text-[12px] leading-relaxed text-stone">
                        {service.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="ml-auto mt-1 size-4 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>
            <p className="border-t border-ink/10 pt-5 text-[11px] uppercase tracking-[0.16em] text-stone lg:max-w-[220px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              Sie sind unsicher? Wir beraten Sie gerne persönlich.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
