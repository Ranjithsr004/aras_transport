import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'gold' | 'outline' | 'light' | 'dark' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
  gold: 'btn-gold',
  outline: 'btn-outline',
  light: 'btn-light',
  dark: 'btn-dark',
  ghost: 'btn-ghost',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-3 text-[11px]',
  md: 'px-6 py-4 text-[12px]',
  lg: 'px-8 py-4.5 text-[12px] sm:text-[13px]',
}

const base =
  'btn group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[2px] font-sans font-bold uppercase tracking-[0.14em] transition-[transform,box-shadow,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'gold',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </button>
  )
}

type ButtonLinkProps = {
  children: ReactNode
  to?: string
  href?: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  ariaLabel?: string
}

export function ButtonLink({
  children,
  to,
  href,
  variant = 'gold',
  size = 'md',
  className,
  onClick,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className)

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        <span className="relative z-10 inline-flex items-center gap-2.5">
          {children}
        </span>
      </a>
    )
  }

  return (
    <Link
      to={to ?? '/'}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </Link>
  )
}
