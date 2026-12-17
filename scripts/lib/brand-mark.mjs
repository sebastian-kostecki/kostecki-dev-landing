import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

// The geometry lives only in src/brand/mark.json (src/brand/mark.ts is its typed view for the
// app); src/__tests__/brand-mark.spec.ts guards that favicon.svg stays equal to it.
export async function readBrandMark() {
  return JSON.parse(await readFile(join(root, 'src', 'brand', 'mark.json'), 'utf8'))
}

/**
 * The mark as a standalone SVG fragment in the mark's own 32x32 coordinates.
 * @param {{ d: string, tile: Record<string, any>, tileBorder: Record<string, any>, accent: Record<string, any> }} mark
 */
export function markFragment({ d, tile, tileBorder, accent }) {
  return [
    `<rect x="${tile.x}" y="${tile.y}" width="${tile.size}" height="${tile.size}" rx="${tile.radius}" fill="${tile.fill}" stroke="${tileBorder.color}" stroke-opacity="${tileBorder.opacity}"/>`,
    `<path d="${d}" fill="#ffffff"/>`,
    `<rect x="${accent.x}" y="${accent.y}" width="${accent.width}" height="${accent.height}" fill="${accent.fill}"/>`,
  ].join('\n  ')
}

/**
 * The whole public/favicon.svg file.
 * @param {Parameters<typeof markFragment>[0] & { viewBox: string }} mark
 */
export function faviconSvg(mark) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.viewBox}" role="img" aria-label="Sebastian Kostecki">
  ${markFragment(mark)}
</svg>
`
}
