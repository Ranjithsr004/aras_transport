import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'

/**
 * Navigate to a section on the home page from any route, with an accessible
 * smooth-scroll fallback and respect for reduced-motion preferences.
 */
export function useSectionNavigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return useCallback(
    (hash: string) => {
      if (location.pathname === '/') {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          })
          window.history.replaceState(null, '', `/#${hash}`)
        }
        return
      }
      navigate(`/#${hash}`)
    },
    [location.pathname, navigate, reduceMotion],
  )
}
