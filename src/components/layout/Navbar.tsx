import { useEffect, useMemo, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { ButtonLink } from '@/components/ui/Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const goToSection = useSectionNavigation()
  const isHome = location.pathname === '/'
  const sectionIds = useMemo(
    () => siteConfig.nav.map((item) => item.hash),
    [],
  )
  const activeSection = useActiveSection(sectionIds, isHome)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const solid = scrolled || !isHome || open
  useBodyScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    if (!panel) return

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

    const focusTimer = window.setTimeout(() => {
      getFocusable()[0]?.focus()
    }, 120)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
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
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    event.preventDefault()
    setOpen(false)
    goToSection(hash)
  }

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return
    event.preventDefault()
    setOpen(false)
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
    window.history.replaceState(null, '', '/')
  }

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-transform focus:translate-y-0"
      >
        Zum Inhalt springen
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,height] duration-500',
          solid
            ? 'border-b border-white/10 bg-ink/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div
          className={cn(
            'container-luxe flex items-center justify-between transition-[height] duration-500',
            scrolled ? 'h-[68px] lg:h-[80px]' : 'h-[78px] lg:h-[94px]',
          )}
        >
          <Link
            to="/"
            aria-label="ARAS Transport und Umzüge – zur Startseite"
            onClick={handleHomeClick}
            className="group flex shrink-0 items-center"
          >
            <Logo
              priority
              className={cn(
                'transition-[height,opacity] duration-500 group-hover:opacity-90',
                scrolled ? 'h-11 lg:h-13' : 'h-12 lg:h-16',
              )}
            />
          </Link>

          <nav
            aria-label="Hauptnavigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {siteConfig.nav.map((item) => {
              const isActive = isHome && activeSection === item.hash
              return (
                <a
                  key={item.hash}
                  href={`/#${item.hash}`}
                  onClick={(event) => handleNavClick(event, item.hash)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'nav-link relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300',
                    isActive
                      ? 'text-cream'
                      : 'text-cream/65 hover:text-cream',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <ButtonLink
              to="/#kontakt"
              size="sm"
              className="hidden xl:inline-flex"
            >
              Kostenloses Angebot
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <a
              href={`/#kontakt`}
              onClick={(event) => handleNavClick(event, 'kontakt')}
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/65 transition-colors hover:text-cream xl:hidden"
            >
              Angebot
              <ArrowUpRight
                className="size-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            className="relative flex h-11 w-11 items-center justify-center border border-cream/15 text-cream transition-colors hover:border-gold/60 lg:hidden"
          >
            <span className="sr-only">
              {open ? 'Menü schließen' : 'Menü öffnen'}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'absolute h-px w-5 bg-current transition-all duration-300',
                open ? 'rotate-45' : '-translate-y-1.5',
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                'absolute h-px w-5 bg-current transition-all duration-300',
                open ? '-rotate-45' : 'translate-y-1.5',
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={
              reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { clipPath: 'inset(0 0 0% 0)' }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: 'inset(0 0 100% 0)' }
            }
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-ink lg:hidden"
          >
            <div className="grain absolute inset-0" aria-hidden="true" />
            <div className="relative flex-1 overflow-y-auto px-6 pb-12 pt-28 sm:px-10">
              <nav aria-label="Mobile Hauptnavigation" className="flex flex-col">
                {siteConfig.nav.map((item, index) => (
                  <motion.a
                    key={item.hash}
                    href={`/#${item.hash}`}
                    onClick={(event) => handleNavClick(event, item.hash)}
                    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.16 + index * 0.06,
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between border-b border-cream/10 py-4"
                  >
                    <span className="font-display text-4xl text-cream transition-colors group-hover:text-gold-light sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-gold/70">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.6 }}
                className="mt-10"
              >
                <ButtonLink
                  to="/#kontakt"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Kostenloses Angebot anfragen
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>

                <div className="mt-8 grid gap-4 border-t border-cream/10 pt-7 text-sm text-cream/60 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <Phone className="size-4 text-gold" aria-hidden="true" />
                    <span>{siteConfig.contact.phone.value}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="size-4 text-gold" aria-hidden="true" />
                    <span>{siteConfig.contact.email.value}</span>
                  </div>
                </div>
                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light/80">
                  Schnell. Sicher. Zuverlässig. Fair.
                </p>
              </motion.div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 right-2 select-none font-display text-[9rem] leading-none text-cream/[0.035]"
            >
              ARAS
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
