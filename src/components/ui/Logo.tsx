import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  priority?: boolean
  alt?: string
}

export function Logo({
  className,
  priority = false,
  alt = 'ARAS Transport und Umzüge',
}: LogoProps) {
  return (
    <img
      src="/images/aras-logo.webp"
      width={720}
      height={626}
      alt={alt}
      className={cn('h-14 w-auto select-none', className)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
    />
  )
}
