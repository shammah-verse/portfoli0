import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

const styles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0F9E99] text-white hover:bg-[#0d8a85] shadow-lg shadow-[#0F9E99]/25 focus-visible:ring-[#0F9E99]/40',
  secondary:
    'bg-white/10 text-white hover:bg-white/20 border border-white/20 focus-visible:ring-white/30',
  ghost:
    'bg-transparent text-[#0F9E99] border border-[#0F9E99]/30 hover:border-[#0F9E99] hover:text-[#0F9E99] focus-visible:ring-[#0F9E99]/30',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60',
          styles[variant],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'

