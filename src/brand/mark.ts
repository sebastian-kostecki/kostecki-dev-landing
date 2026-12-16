// Single source of geometry for the SK monogram. Letters are filled shapes (no <text>, no font),
// so the header, favicon.svg, the PNG icons and the OG image look the same everywhere.
// scripts/lib/brand-mark.mjs reads this file; src/__tests__/brand-mark.spec.ts keeps all copies equal.
// Monospace-style S and K, 14 units tall, on a 32x32 tile.

export const viewBox = '0 0 32 32'

export const d =
  'M5.5 9h9v2.6h-9zM5.5 9h2.6v8.3h-2.6zM5.5 14.7h9v2.6h-9zM11.9 14.7h2.6v8.3h-2.6zM5.5 20.4h9v2.6h-9zM17.5 9h2.6v14h-2.6zM20.1 14.4L23.6 9h3.2L21.6 16.2zM20.1 17.6L21.6 15.6L26.9 23h-3.3z'

// Tile: site background token (--color-background) with a hairline in the --color-border tone.
export const tile = { x: 0.5, y: 0.5, size: 31, radius: 5, fill: '#0c0c0e' } as const
export const tileBorder = { color: '#ffffff', opacity: 0.18 } as const

// Terminal-cursor underscore. The only red in the mark; the header and footer leave it out so
// the red budget of the page (phase 4) is not touched. Favicon and OG image include it.
export const accent = { x: 19, y: 25.2, width: 7.5, height: 1.6, fill: '#e63946' } as const
