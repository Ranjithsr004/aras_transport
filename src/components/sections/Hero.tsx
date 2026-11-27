import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { ArrowRight, ArrowUpRight, MoveDown } from 'lucide-react'
import { images } from '@/data/images'
import { siteConfig } from '@/config/site'
import { ButtonLink } from '@/components/ui/Button'
import { SmartImage } from '@/components/ui/SmartImage'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 42])

  return (
    <section
      ref={ref}
      id="startseite"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-cream"
    >
      <motion.div
        className="absolute -inset-y-[6%] inset-x-0 scale-[1.04]"
        style={reduceMotion ? undefined : { y: imageY }}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <SmartImage
          image={images.hero}
          alt="Zwei Mitarbeiter von ARAS Transport und Umzüge verladen ein Sofa in einen Transporter vor einem Wohnhaus."
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[68%_center] sm:object-[60%_center] lg:object-[58%_center]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/5 to-ink/70"
      />
      <div aria-hidden="true" className="grain absolute inset-0" />

      <div className="container-luxe relative z-10 w-full pb-36 pt-32 sm:pb-40 sm:pt-36 lg:pb-48 lg:pt-40">
        <div className="max-w-[1080px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-9 bg-gold" aria-hidden="true" />
            <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-gold-light sm:text-[11px]">
              Umzüge · Transporte · Montage
            </p>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[1050px] font-display text-[clamp(2.9rem,7.2vw,6.5rem)] leading-[0.94] tracking-[-0.03em] text-balance text-cream"
          >
            Wir bewegen, was Ihnen{' '}
            <span className="gold-text italic">wichtig ist.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg lg:text-xl"
          >
            Ihr zuverlässiger Partner für Umzüge, Transporte und Möbelmontage.
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-cream/55 sm:text-[15px]"
          >
            Von privaten Umzügen bis zu professionellen Transportlösungen – wir
            kümmern uns um einen sicheren, reibungslosen und zuverlässigen
            Ablauf.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <ButtonLink to="/#kontakt" size="lg">
              Kostenloses Angebot anfragen
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#leistungen" variant="light" size="lg">
              Unsere Leistungen entdecken
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-cream/10 pt-6"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-gold-light sm:text-[11px]">
              Schnell. Sicher. Zuverlässig.
            </p>
            <span className="hidden h-3 w-px bg-cream/20 sm:block" aria-hidden="true" />
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40 sm:text-[11px]">
              Privat &amp; Gewerbe · Nah &amp; Fern
            </p>
            <span className="hidden h-3 w-px bg-cream/20 sm:block" aria-hidden="true" />
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40 sm:text-[11px]">
              Einsatzgebiet: {siteConfig.serviceArea}
            </p>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 xl:block"
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.42em] text-cream/30 [writing-mode:vertical-rl]">
          ARAS · Transport und Umzüge
        </p>
      </div>

      <div className="absolute bottom-28 right-8 hidden items-center gap-3 lg:flex">
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-cream/35">
          Scrollen
        </span>
        <span className="flex h-10 w-10 items-center justify-center border border-cream/15 text-gold">
          <MoveDown className="size-4" aria-hidden="true" />
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent"
      />
    </section>
  )
}
