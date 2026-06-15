import { useState, useEffect } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface NavLinkProps {
  to: string
  label: string
  isActive?: boolean
  onClick?: () => void
  className?: string
}

export const NavLink = ({ to, label, isActive = false, onClick, className }: NavLinkProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const location = useLocation()

  // To support scrolling to hash after a route transition
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const element = document.getElementById(id) || document.getElementsByName(id)[0]
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If we are already on the current page and clicking an anchor, scroll smoothly
    if (to.startsWith('/#') && location.pathname === '/') {
      const id = to.replace('/#', '')
      const element = document.getElementById(id) || document.getElementsByName(id)[0]
      if (element) {
        e.preventDefault()
        element.scrollIntoView({ behavior: 'smooth' })
        // Update URL without jump
        window.history.pushState(null, '', `/#${id}`)
      }
    }
    if (onClick) onClick()
  }

  const commonClasses = cn(
    'relative cursor-pointer text-sm font-medium capitalize tracking-[0.2em] transition-colors duration-200',
    'text-inherit hover:text-[#0F9E99]',
    className,
  )

  const underline = (
    <span
      className={cn(
        'absolute bottom-[-6px] left-0 h-[2.5px] origin-left',
        'bg-current rounded-full transition-all duration-300 ease-out',
        'will-change-transform',
        isActive || isHovered ? 'w-full opacity-100' : 'w-0 opacity-0',
      )}
      style={{
        transform: isActive || isHovered ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        filter: isActive ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))' : 'none',
      }}
      aria-hidden="true"
    />
  )

  return (
    <RouterLink
      to={to}
      className={commonClasses}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {label}
      {underline}
    </RouterLink>
  )
}

