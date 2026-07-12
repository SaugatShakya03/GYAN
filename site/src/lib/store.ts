// Shared mutable scroll state — written by the scroll engine + camera rig,
// read every frame by the 3D scene. Deliberately not React state (no re-renders).

export type SectionId =
  | 'hero'
  | 'stakes'
  | 'meridian'
  | 'ask'
  | 'retrieve'
  | 'prove'
  | 'split'
  | 'evidence'
  | 'agentic'
  | 'outro'
  | 'about'

export const SECTION_ORDER: SectionId[] = [
  'hero',
  'stakes',
  'meridian',
  'ask',
  'retrieve',
  'prove',
  'split',
  'evidence',
  'agentic',
  'outro',
  'about',
]

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
const coarsePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export const scrollState = {
  /** overall scroll progress 0..1 */
  p: 0,
  /** pointer, normalized -1..1 */
  mouse: { x: 0, y: 0 },
  reduced: prefersReduced,
  coarse: coarsePointer,
  /** section start fractions, measured from layout */
  fracs: [] as { id: SectionId; start: number }[],
  /** data-line head position (world xz) — written by DataLine, read by DotFloor */
  head: { x: 4, z: 3 },
  /** data-line draw progress 0..1 — written by DataLine, read by CameraRig */
  lineT: 0,
  /** camera focus (world xz) — written by CameraRig, read by DotFloor */
  focus: { x: 2, z: 2 },
}

export function measureSections() {
  const els = Array.from(
    document.querySelectorAll<HTMLElement>('[data-node]'),
  )
  const total = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  scrollState.fracs = els
    .map((el) => ({
      id: el.dataset.node as SectionId,
      start: Math.min(1, el.offsetTop / total),
    }))
    .sort((a, b) => a.start - b.start)
}

/** which camera span are we in: keys a -> b with local t 0..1 */
export function spanAt(p: number): { a: SectionId; b: SectionId; t: number } {
  const f = scrollState.fracs
  if (f.length === 0) return { a: 'hero', b: 'hero', t: 0 }
  if (p <= f[0].start) return { a: f[0].id, b: f[0].id, t: 0 }
  for (let i = 0; i < f.length - 1; i++) {
    if (p < f[i + 1].start) {
      const t = (p - f[i].start) / (f[i + 1].start - f[i].start)
      return { a: f[i].id, b: f[i + 1].id, t }
    }
  }
  return { a: f[f.length - 1].id, b: f[f.length - 1].id, t: 1 }
}

/** local progress 0..1 within one section's span */
export function localOf(id: SectionId, p: number): number {
  const f = scrollState.fracs
  const i = f.findIndex((s) => s.id === id)
  if (i < 0) return 0
  const start = f[i].start
  const end = i + 1 < f.length ? f[i + 1].start : 1
  if (end <= start) return 0
  return Math.min(1, Math.max(0, (p - start) / (end - start)))
}

export function startOf(id: SectionId): number {
  const s = scrollState.fracs.find((f) => f.id === id)
  return s ? s.start : 0
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
export const smooth = (t: number) => t * t * (3 - 2 * t)
/** eased with a dwell at both ends so the camera settles while text plays */
export const dwellEase = (t: number) =>
  smooth(clamp01((t - 0.16) / (0.84 - 0.16)))
