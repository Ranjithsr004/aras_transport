import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { processSteps } from '@/data/services'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Process() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="process-title"
      className="relative overflow-hidden bg-charcoal py-20 text-cream sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.1),transparent_65%)]"
      />
      <div className="container-luxe relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              tone="dark"
              eyebrow="05 — Ablauf"
              id="process-title"
              title={
                <>
                  So einfach funktioniert{' '}
                  <span className="gold-text italic">Ihr Umzug</span>
                </>
              }
              titleClassName="lg:text-[3.8rem]"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-cream/60">
              In vier klaren Schritten von der ersten Anfrage bis zur
              Durchführung – persönlich begleitet und auf Ihr Vorhaben
              abgestimmt.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-7">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-7 top-6 w-px bg-cream/10 lg:hidden"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-6 left-7 top-6 w-px origin-top bg-gradient-to-b from-gold via-gold/60 to-gold/10 lg:hidden"
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-cream/10 lg:block"
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-gradient-to-r from-gold via-gold/60 to-gold/10 lg:block"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={reduceMotion ? undefined : { scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />

          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal
                key={step.number}
                delay={index * 0.1}
                className="relative flex gap-5 lg:block"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border border-gold/40 bg-charcoal text-gold shadow-[0_0_0_6px_#151518] lg:h-14 lg:w-14">
                  <Icon
                    className="size-5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
                <div className="lg:mt-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl text-gold-light/45">
                      {step.number}
                    </span>
                    <h3 className="font-display text-2xl leading-none text-cream sm:text-[1.65rem]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-cream/55">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal
          delay={0.15}
          className="mt-12 flex flex-col gap-5 border-t border-cream/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/45">
            Bereit für den ersten Schritt?
          </p>
          <ButtonLink to="/#kontakt" variant="light" size="sm">
            Anfrage starten
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
