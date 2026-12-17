import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { markFragment, readBrandMark } from './lib/brand-mark.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outPath = join(root, 'public', 'og-image.png')

// Geometry of the SK mark comes from src/brand/mark.json, the same source as favicon.svg.
const mark = await readBrandMark()
// The role line is the hero label of the Polish dictionary, so the image cannot drift from it.
const pl = JSON.parse(await readFile(join(root, 'src', 'content', 'pl.json'), 'utf8'))
const role = String(pl.hero.label).replace(/&/g, '&amp;').replace(/</g, '&lt;')

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0c0c0e"/>
  <rect x="80" y="80" width="1040" height="470" rx="24" fill="#141416" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
  <g transform="translate(120 215) scale(5)">
  ${markFragment(mark)}
  </g>
  <text x="340" y="280" fill="#ffffff" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="64" font-weight="800">Sebastian Kostecki</text>
  <text x="340" y="360" fill="#a1a1aa" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="36" font-weight="500">${role}</text>
  <text x="340" y="430" fill="#e63946" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="28" font-weight="600">kostecki.dev</text>
</svg>
`

await sharp(Buffer.from(svg)).png().toFile(outPath)
console.log('Generated public/og-image.png')
