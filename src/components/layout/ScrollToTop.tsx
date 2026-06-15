import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // When visiting the root path, always scroll to top on initial load or reload,
    // ignoring any preserved scroll state or hash, as requested by the user.
    if (pathname === '/' && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    } else if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id) || document.getElementsByName(id)[0]
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }, [pathname, hash])

  return null
}
