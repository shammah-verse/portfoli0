import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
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

  return (
    <Link
      to={to}
      spy
      smooth
      offset={-80}
      duration={600}
      onSetActive={() => {}}
      className={cn(
        'relative cursor-pointer text-sm font-medium uppercase tracking-[0.2em] transition-colors duration-200',
        'text-inherit hover:text-[#0F9E99]',
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {label}

      {/* Doodle-style underline */}
      <span
        className={cn(
          'absolute bottom-[-6px] left-0 h-[2.5px] origin-left',
          'bg-current rounded-full transition-all duration-300 ease-out',
          'will-change-transform',
          isActive || isHovered ? 'w-full opacity-100' : 'w-0 opacity-0',
        )}
        style={{
          // Subtle skew for organic feel - only apply on active/hover
          transform: isActive || isHovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          filter: isActive ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))' : 'none',
        }}
        aria-hidden="true"
      />
    </Link>
  )
}
