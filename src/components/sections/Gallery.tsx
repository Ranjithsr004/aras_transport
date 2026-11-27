import { useCallback, useState } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { images } from '@/data/images'
import { cn } from '@/lib/utils'
import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SmartImage } from '@/components/ui/SmartImage'

type GalleryItem = LightboxItem & {
  aspect: string
}

const galleryItems: GalleryItem[] = [
  {
    image: images.gallery01,
    title: 'Privatumzug',
    subtitle: 'Sorgfältiger Transport Ihrer Möbel',
    alt: 'Mitarbeiter von ARAS tragen ein Sofa in ein Wohnhaus.',
    aspect: 'aspect-[4/3]',
  },
  {
    image: images.gallery02,
    title: 'Verladung',
    subtitle: 'Sichere Handhabung und professionelle Sicherung',
    alt: 'Mitarbeiter von ARAS verladen ein Sofa in einen Möbeltransporter.',
    aspect: 'aspect-[4/3]',
  },
  {
    image: images.gallery03,
    title: 'Transporte',
    subtitle: 'Nah- und Ferntransporte mit unserem Fuhrpark',
    alt: 'Schwarzer Transporter von ARAS auf einer Landstraße bei Sonnenuntergang.',
    aspect: 'aspect-[16/10]',
  },
  {
    image: images.gallery04,
    title: 'Paketlieferung',
    subtitle: 'Persönlich und zuverlässig zugestellt',
    alt: 'Mitarbeiter von ARAS mit einem Paket vor einem Wohnhaus.',
    aspect: 'aspect-[4/5]',
  },
  {
    image: images.gallery05,
    title: 'Firmenumzug',
    subtitle: 'Lösungen für Unternehmen und Gewerbe',
    alt: 'Transporter von ARAS vor einer Stadtkulisse bei Sonnenuntergang.',
    aspect: 'aspect-[4/3]',
  },
  {
    image: images.gallery06,
    title: 'Verpackung',
    subtitle: 'Sorgfältig vorbereitet für einen sicheren Transport',
    alt: 'Kartons und Pflanzen beim Umzug mit ARAS.',
    aspect: 'aspect-[3/4]',
  },
  {
    image: images.gallery07,
    title: 'Einrichtung',
    subtitle: 'Möbel und Objekte mit Sorgfalt behandelt',
    alt: 'Möbel, Kartons und Lampe beim Transport mit ARAS.',
    aspect: 'aspect-[1/1]',
  },
  {
    image: images.gallery08,
    title: 'Möbelmontage',
    subtitle: 'Fachgerechte Montage und Demontage',
    alt: 'Möbel und Einrichtung im Laderaum eines ARAS Transporters.',
    aspect: 'aspect-[4/5]',
  },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const navigate = useCallback(
    (next: number) => setActive(next),
    [],
  )

  return (
    <section
      id="galerie"
      aria-labelledby="gallery-title"
      className="scroll-mt-24 bg-cream-2 py-20 sm:py-24 lg:py-32"
    >
      <div className="container-luxe">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              id="gallery-title"
              eyebrow="06 — Galerie"
              title={
                <>
                  Einblicke in{' '}
                  <span className="gold-text italic">unsere Arbeit</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-stone">
              Impressionen aus den Bereichen Umzug, Transport und Montage –
              sorgfältig, professionell und mit Blick fürs Detail.
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-stone/70">
              Ein Auszug aus unseren Leistungen
            </p>
          </Reveal>
        </div>

        <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.title}
              delay={Math.min(index * 0.04, 0.2)}
              y={18}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-haspopup="dialog"
                aria-label={`${item.title} – Bild vergrößern`}
                className="group relative block w-full overflow-hidden bg-ink text-left"
              >
                <div className={cn('relative overflow-hidden', item.aspect)}>
                  <SmartImage
                    image={item.image}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-cream/20 bg-ink/50 text-cream opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:border-gold/60 group-hover:text-gold group-hover:opacity-100">
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-4">
                    <span>
                      <span className="block text-[8px] font-semibold uppercase tracking-[0.22em] text-gold-light/90">
                        Galerie
                      </span>
                      <span className="mt-1 block font-display text-lg leading-none text-cream sm:text-xl">
                        {item.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mb-0.5 size-3.5 shrink-0 text-cream/40 transition-colors group-hover:text-gold"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[11px] uppercase tracking-[0.16em] text-stone">
            Weitere Eindrücke folgen.
          </p>
          <a
            href="/#kontakt"
            className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:text-gold-deep"
          >
            Ihr Projekt besprechen
            <ArrowUpRight
              className="size-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>

      <Lightbox
        items={galleryItems}
        index={active}
        onClose={close}
        onNavigate={navigate}
      />
    </section>
  )
}
