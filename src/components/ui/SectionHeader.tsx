import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  eyebrow: string
  title: ReactNode
  id?: string
  description?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  id,
  description,
  tone = 'light',
  align = 'left',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  const isDark = tone === 'dark'

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3',
          align === 'center' && 'justify-center',
        )}
      >
        <span
          className={cn('h-px w-8', isDark ? 'bg-gold/80' : 'bg-gold-deep/70')}
          aria-hidden="true"
        />
        <p
          className={cn(
            'text-[10px] font-bold uppercase tracking-[0.3em] sm:text-[11px]',
            isDark ? 'text-gold-light' : 'text-gold-deep',
          )}
        >
          {eyebrow}
        </p>
      </div>

      <h2
        id={id}
        className={cn(
          'mt-5 font-display text-[2.6rem] leading-[0.98] tracking-[-0.025em] text-balance sm:text-5xl lg:text-[4.15rem]',
          isDark ? 'text-cream' : 'text-ink',
          titleClassName,
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'mt-6 max-w-2xl text-[15px] leading-relaxed sm:text-base',
            isDark ? 'text-cream/65' : 'text-stone',
            align === 'center' && 'mx-auto',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
