import type { ImageAsset } from '@/data/images'

type SmartImageProps = {
  image: ImageAsset
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function SmartImage({
  image,
  alt,
  className,
  sizes = '100vw',
  priority = false,
}: SmartImageProps) {
  const largest = image.widths[image.widths.length - 1]
  const srcSet = image.widths
    .map((width) => `${image.base}-${width}.webp ${width}w`)
    .join(', ')

  return (
    <img
      src={`${image.base}-${largest}.webp`}
      srcSet={image.widths.length > 1 ? srcSet : undefined}
      sizes={image.widths.length > 1 ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={className}
    />
  )
}
