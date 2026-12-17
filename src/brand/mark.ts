// Typed view of the SK monogram geometry. The data lives in mark.json so that both the app and
// the plain node scripts (scripts/lib/brand-mark.mjs) import the same file, with no parser.
// Letters are filled shapes (no <text>, no font), so the header, favicon.svg, the PNG icons and
// the OG image look the same everywhere. src/__tests__/brand-mark.spec.ts keeps all copies equal.
// Monospace-style S and K, 14 units tall, on a 32x32 tile.
import mark from './mark.json'

export const { viewBox, d, tile, tileBorder } = mark

// Terminal-cursor underscore. The only red in the mark; the header and footer leave it out so
// the red budget of the page (phase 4) is not touched. Favicon and OG image include it.
export const { accent } = mark
