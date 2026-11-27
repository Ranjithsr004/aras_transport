import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'

/** Keeps hash links usable with the fixed header and restores scroll on route changes. */
export function ScrollManager() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const hash = location.hash.replace('#', '')

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const timer = window.setTimeout(() => {
      const element = document.getElementById(hash)
      if (!element) return
      element.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 90)

    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash, reduceMotion])

  return null
}
