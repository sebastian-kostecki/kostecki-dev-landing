import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

// src/brand/mark.ts is TypeScript, which plain node scripts cannot import. The geometry lives
// only there; this reader parses the literals, and src/__tests__/brand-mark.spec.ts guards that
// favicon.svg stays equal to it.
export async function readBrandMark() {
  const source = await readFile(join(root, 'src', 'brand', 'mark.ts'), 'utf8')
  /** @param {string} name */
  const string = (name) => {
    const match = new RegExp(`export const ${name} =\\s*'([^']+)'`).exec(source)
    if (!match) throw new Error(`src/brand/mark.ts: no string literal "${name}"`)
    return match[1]
  }
  /** @param {string} name */
  const record = (name) => {
    const match = new RegExp(`export const ${name} = \\{([^}]+)\\}`).exec(source)
    if (!match) throw new Error(`src/brand/mark.ts: no object literal "${name}"`)
    return Object.fromEntries(
      [...match[1].matchAll(/(\w+):\s*('[^']*'|[\d.]+)/g)].map(([, key, value]) => [
        key,
        value.startsWith("'") ? value.slice(1, -1) : Number(value),
      ]),
    )
  }
  return {
    viewBox: string('viewBox'),
    d: string('d'),
    tile: record('tile'),
    tileBorder: record('tileBorder'),
    accent: record('accent'),
  }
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
