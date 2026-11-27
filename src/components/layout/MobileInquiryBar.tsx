import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

/** Mobile-only conversion bar; hides while the contact form or footer is visible. */
export function MobileInquiryBar() {
  const [pastFold, setPastFold] = useState(false)
  const [nearConversion, setNearConversion] = useState(false)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setPastFold(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const targets = [
      document.getElementById('kontakt'),
      document.querySelector('footer'),
    ].filter((element): element is HTMLElement => Boolean(element))

    if (!targets.length) {
      setNearConversion(false)
      return
    }

    const visible = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        })
        setNearConversion(visible.size > 0)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [location.pathname])

  const show = pastFold && !nearConversion

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: 90, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-ink/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg lg:hidden"
        >
          <Link
            to="/#kontakt"
            className="btn btn-gold flex w-full items-center justify-center gap-2 rounded-[2px] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            Kostenloses Angebot anfragen
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
