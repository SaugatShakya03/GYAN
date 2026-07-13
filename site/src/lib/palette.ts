// Palette system. Default = Porcelain Lavender. Preview others with ?pal=cream|mint.
// Colors chosen as a set: light pastel base, warm-neutral light bounce (kills the
// old steely blue), bright near-white buildings, so the gold beam and cobalt/red
// accents read cleanly on all three.
export type PalName = 'lavender' | 'cream' | 'mint'

interface Pal3D {
  bg: string
  ground: string
  hemiBottom: string
  kit: string
}

// More chroma in the base so it reads as a PASTEL (not gray), brighter kit +
// ground so buildings pop against the bloom.
const PALETTES: Record<PalName, Pal3D> = {
  lavender: { bg: '#ece6f6', ground: '#e7e0f2', hemiBottom: '#efe9f7', kit: '#ffffff' },
  cream: { bg: '#f6efe1', ground: '#f0e8d6', hemiBottom: '#f3ecdc', kit: '#fffdf6' },
  mint: { bg: '#e7f2eb', ground: '#dfeee6', hemiBottom: '#e6f1ea', kit: '#fbfffc' },
}

const req =
  typeof window !== 'undefined'
    ? (new URLSearchParams(window.location.search).get('pal') as PalName)
    : null

export const PAL_NAME: PalName = PALETTES[req as PalName] ? (req as PalName) : 'lavender'
export const PAL = PALETTES[PAL_NAME]
