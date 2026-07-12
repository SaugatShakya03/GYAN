// Shared mutable scroll state + the JOURNEY PHASE ENGINE.
// Single source of truth consumed every frame by CameraRig, DataLine, port glows
// and the checkpoint list UI. Deliberately not React state (no re-renders).

export type SectionId =
  | 'hero'
  | 'stakes'
  | 'cp1'
  | 'cp2'
  | 'cp3'
  | 'cp4'
  | 'cp5'
  | 'caps'
  | 'outro'
  | 'about'

export const SECTION_ORDER: SectionId[] = [
  'hero',
  'stakes',
  'cp1',
  'cp2',
  'cp3',
  'cp4',
  'cp5',
  'caps',
  'outro',
  'about',
]

export const CHECKPOINTS = ['cp1', 'cp2', 'cp3', 'cp4', 'cp5'] as const
/** fraction of each checkpoint section spent PARKED before the beam travels on */
export const PARK = 0.52
/** beam tip resting param before the journey begins (ignition stub) */
export const IGNITE_U = 0.012

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
const coarsePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export const scrollState = {
  /** overall scroll progress 0..1 */
  p: 0,
  mouse: { x: 0, y: 0 },
  reduced: prefersReduced,
  coarse: coarsePointer,
  fracs: [] as { id: SectionId; start: number }[],
  /** beam tip position (world xz) — written by DataLine */
  head: { x: 4, z: 2 },
  /** camera focus (world xz) — written by CameraRig */
  focus: { x: 3, z: 2 },
}

/** beam-curve params of each checkpoint port; filled by DataLine after build */
export const journey = {
  portU: [0.2, 0.4, 0.6, 0.8, 0.99] as number[],
  ready: false,
}

export function measureSections() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-node]'))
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

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
export const smooth = (t: number) => t * t * (3 - 2 * t)

function spanOf(id: SectionId): [number, number] {
  const f = scrollState.fracs
  const i = f.findIndex((s) => s.id === id)
  if (i < 0) return [0, 0]
  return [f[i].start, i + 1 < f.length ? f[i + 1].start : 1]
}

export function localOf(id: SectionId, p: number): number {
  const [s, e] = spanOf(id)
  if (e <= s) return 0
  return clamp01((p - s) / (e - s))
}

export interface JourneyState {
  /** beam tip param 0..1 along the curve */
  tipU: number
  /** 0 parked · rises to 1 mid-travel · back to 0 on arrival (sin bell) */
  travel: number
  /** camera key blend: a → b at eased t */
  a: SectionId
  b: SectionId
  t: number
  /** which checkpoint is parked/active (0-4), or -1 */
  active: number
}

/** THE phase function. Park at each checkpoint while its card is up;
 *  travel only in the tail of each section. */
export function journeyAt(p: number): JourneyState {
  const f = scrollState.fracs
  const pu = journey.portU
  if (f.length === 0) {
    return { tipU: IGNITE_U, travel: 0, a: 'hero', b: 'hero', t: 0, active: -1 }
  }

  const seg = (id: SectionId) => localOf(id, p)
  const [heroS] = spanOf('hero')
  const [stakesS] = spanOf('stakes')
  const [cp1S] = spanOf('cp1')

  // --- before the journey: hero ---
  if (p < stakesS || p <= heroS) {
    const l = seg('hero')
    return {
      tipU: IGNITE_U,
      travel: 0,
      a: 'hero',
      b: 'stakes',
      t: smooth(clamp01((l - 0.75) / 0.25)) * 0.4,
      active: -1,
    }
  }

  // --- stakes: beam wakes, then travels to checkpoint 01 ---
  if (p < cp1S) {
    const l = seg('stakes')
    if (l < 0.3) {
      return { tipU: IGNITE_U, travel: 0, a: 'stakes', b: 'stakes', t: 0, active: -1 }
    }
    const n = clamp01((l - 0.3) / 0.7)
    return {
      tipU: IGNITE_U + (pu[0] - IGNITE_U) * smooth(n),
      travel: Math.sin(Math.PI * n),
      a: 'stakes',
      b: 'cp1',
      t: smooth(n),
      active: -1,
    }
  }

  // --- the five checkpoints ---
  for (let i = 0; i < 5; i++) {
    const id = CHECKPOINTS[i] as SectionId
    const [s, e] = spanOf(id)
    if (p >= s && p < e) {
      const l = clamp01((p - s) / (e - s))
      const isLast = i === 4
      if (l < PARK || isLast) {
        return { tipU: pu[i], travel: 0, a: id, b: id, t: 0, active: i }
      }
      const n = clamp01((l - PARK) / (1 - PARK))
      const next = CHECKPOINTS[i + 1] as SectionId
      return {
        tipU: pu[i] + (pu[i + 1] - pu[i]) * smooth(n),
        travel: Math.sin(Math.PI * n),
        a: id,
        b: next,
        t: smooth(n),
        active: n < 0.5 ? i : i + 1,
      }
    }
  }

  // --- after cp5: caps panel, outro, about ---
  const [outroS] = spanOf('outro')
  const [aboutS] = spanOf('about')
  if (p < outroS) {
    const l = seg('caps')
    return {
      tipU: pu[4],
      travel: 0,
      a: 'cp5',
      b: 'caps',
      t: smooth(l),
      active: -1,
    }
  }
  if (p < aboutS) {
    const l = seg('outro')
    return {
      tipU: pu[4],
      travel: 0,
      a: 'caps',
      b: 'outro',
      t: smooth(clamp01(l * 1.6)),
      active: -1,
    }
  }
  return { tipU: pu[4], travel: 0, a: 'outro', b: 'about', t: 1, active: -1 }
}
