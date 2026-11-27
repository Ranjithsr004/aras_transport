import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ImageAsset } from '@/data/images'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { SmartImage } from '@/components/ui/SmartImage'

export type LightboxItem = {
  image: ImageAsset
  title: string
  subtitle: string
  alt: string
}

type LightboxProps = {
  items: readonly LightboxItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const open = index !== null
  const reduceMotion = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const current = index !== null ? items[index] : null

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    previousFocus.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80)
    return () => {
      window.clearTimeout(timer)
      previousFocus.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open || index === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate((index - 1 + items.length) % items.length)
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate((index + 1) % items.length)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled])',
        ) ?? [],
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, index, items.length, onClose, onNavigate])

  if (!open || index === null || !current) return null

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Bildergalerie"
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-cream backdrop-blur-md"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="relative flex h-full flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Galerie schließen"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center border border-cream/20 bg-ink/60 text-cream transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4 pr-20 sm:px-8 sm:pr-24">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Galerie
            </p>
            <p className="mt-1 text-xs text-cream/45">
              {current.title}
            </p>
          </div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-cream/40">
            {String(index + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </p>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-4 sm:px-16 sm:py-6">
          <motion.div
            key={index}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-full"
          >
            <SmartImage
              image={current.image}
              alt={current.alt}
              sizes="(min-width: 1024px) 80vw, 96vw"
              className="max-h-[62vh] w-auto max-w-full border border-cream/10 object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:max-h-[70vh]"
            />
          </motion.div>

          <button
            type="button"
            onClick={() => onNavigate((index - 1 + items.length) % items.length)}
            aria-label="Vorheriges Bild"
            className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-cream/20 bg-ink/60 text-cream transition-colors hover:border-gold hover:text-gold sm:flex lg:left-6"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((index + 1) % items.length)}
            aria-label="Nächstes Bild"
            className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-cream/20 bg-ink/60 text-cream transition-colors hover:border-gold hover:text-gold sm:flex lg:right-6"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-cream/10 px-5 py-5 sm:px-8">
          <div className="min-w-0">
            <h2 className="font-display text-2xl leading-none text-cream">
              {current.title}
            </h2>
            <p className="mt-1.5 truncate text-xs text-cream/45">
              {current.subtitle}
            </p>
          </div>
          <div className="flex shrink-0 gap-2 sm:hidden">
            <button
              type="button"
              onClick={() =>
                onNavigate((index - 1 + items.length) % items.length)
              }
              aria-label="Vorheriges Bild"
              className="flex h-10 w-10 items-center justify-center border border-cream/20 text-cream"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((index + 1) % items.length)}
              aria-label="Nächstes Bild"
              className="flex h-10 w-10 items-center justify-center border border-cream/20 text-cream"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body,
  )
}
