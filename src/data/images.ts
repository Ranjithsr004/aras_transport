export type ImageAsset = {
  base: string
  widths: readonly number[]
  width: number
  height: number
}

const asset = (
  name: string,
  widths: readonly number[],
  width: number,
  height: number,
): ImageAsset => ({
  base: `/images/${name}`,
  widths,
  width,
  height,
})

export const images = {
  hero: asset('hero', [800, 1280, 1920], 1920, 960),
  about: asset('about', [900, 1400], 1400, 770),
  why: asset('why', [800, 1200], 1200, 1137),
  cta: asset('cta', [1280, 1920], 1920, 669),
  privat: asset('privat', [700, 1200], 1200, 606),
  firmen: asset('firmen', [700, 1200], 1200, 418),
  transporte: asset('transporte', [700, 1200], 1200, 553),
  paket: asset('paket', [600, 900], 900, 825),
  moebel: asset('moebel', [700, 1200], 1200, 635),
  montage: asset('montage', [600, 900], 900, 900),
  gallery01: asset('gallery-01', [640, 1000], 1000, 505),
  gallery02: asset('gallery-02', [640, 1000], 1000, 529),
  gallery03: asset('gallery-03', [640, 1000], 1000, 461),
  gallery04: asset('gallery-04', [600, 900], 900, 825),
  gallery05: asset('gallery-05', [640, 1000], 1000, 349),
  gallery06: asset('gallery-06', [500, 700], 700, 761),
  gallery07: asset('gallery-07', [600, 800], 800, 669),
  gallery08: asset('montage', [600, 900], 900, 900),
} as const

export type ImageKey = keyof typeof images
