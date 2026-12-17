export interface BrandMark {
  viewBox: string
  d: string
  tile: { x: number; y: number; size: number; radius: number; fill: string }
  tileBorder: { color: string; opacity: number }
  accent: { x: number; y: number; width: number; height: number; fill: string }
}

export function readBrandMark(): Promise<BrandMark>
export function markFragment(mark: BrandMark): string
export function faviconSvg(mark: BrandMark): string
