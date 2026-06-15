import { useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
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
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const isRouterLink = to.startsWith('/')
  
  const handleAnchorClick = () => {
    if (!isHome) {
      navigate('/' + (to ? `#${to}` : ''))
      if (onClick) onClick()
    } else {
      if (onClick) onClick()
    }
  }

  const commonClasses = cn(
    'relative cursor-pointer text-sm font-medium lowercase tracking-[0.2em] transition-colors duration-200',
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

  if (isRouterLink) {
    return (
      <RouterLink
        to={to}
        className={commonClasses}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        {label}
        {underline}
      </RouterLink>
    )
  }

  return (
    <ScrollLink
      to={to}
      spy
      smooth
      offset={-80}
      duration={600}
      onSetActive={() => {}}
      className={commonClasses}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleAnchorClick}
    >
      {label}
      {underline}
    </ScrollLink>
  )
}
