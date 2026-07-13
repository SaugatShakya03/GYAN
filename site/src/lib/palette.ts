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

const PALETTES: Record<PalName, Pal3D> = {
  lavender: { bg: '#f3f1f8', ground: '#efedf6', hemiBottom: '#ece9f3', kit: '#fbfaff' },
  cream: { bg: '#f6f2ea', ground: '#f1ede3', hemiBottom: '#efe8da', kit: '#fdfbf6' },
  mint: { bg: '#eef5f0', ground: '#e9f2ec', hemiBottom: '#e4efe8', kit: '#f8fdfa' },
}

const req =
  typeof window !== 'undefined'
    ? (new URLSearchParams(window.location.search).get('pal') as PalName)
    : null

export const PAL_NAME: PalName = PALETTES[req as PalName] ? (req as PalName) : 'lavender'
export const PAL = PALETTES[PAL_NAME]
