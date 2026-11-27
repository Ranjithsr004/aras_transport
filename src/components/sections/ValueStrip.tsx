import { BadgeCheck, ClipboardList, ShieldCheck, Wrench } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

const values = [
  {
    title: 'Zuverlässiger Service',
    description: 'Verlässliche Abläufe und klare Kommunikation von Anfang an.',
    icon: BadgeCheck,
  },
  {
    title: 'Sicherer Transport',
    description: 'Sorgfältiger Umgang mit Möbeln und persönlichen Gegenständen.',
    icon: ShieldCheck,
  },
  {
    title: 'Professionelle Montage',
    description: 'Fachgerechte Demontage und Montage Ihrer Möbel.',
    icon: Wrench,
  },
  {
    title: 'Individuelle Planung',
    description: 'Auf Ihre Anforderungen abgestimmte Lösungen.',
    icon: ClipboardList,
  },
]

export function ValueStrip() {
  return (
    <section
      aria-label="Unsere Werte"
      className="relative z-20 -mt-14 sm:-mt-16 lg:-mt-20"
    >
      <div className="container-luxe">
        <div className="border-t-2 border-gold/80 bg-cream shadow-[0_30px_80px_-30px_rgba(8,8,10,0.45)]">
          <div className="grid grid-cols-2 gap-px bg-ink/10 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal
                  key={value.title}
                  delay={index * 0.08}
                  y={18}
                  className="group bg-cream p-5 transition-colors duration-500 hover:bg-cream-2 sm:p-7 lg:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 text-gold-deep transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg text-ink/20">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl leading-tight text-ink sm:text-[1.4rem]">
                    {value.title}
                  </h2>
                  <p className="mt-2 text-[12px] leading-relaxed text-stone sm:text-[13px]">
                    {value.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
