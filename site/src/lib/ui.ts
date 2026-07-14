// Tiny shared UI signals: the global "Works with" modal opener + a 3D hover
// tooltip store. Both decouple triggers (nav, logo strip, 3D billboards) from
// the single host component that renders the overlay.

/* ---------- Works With modal ---------- */
export function openWorksWith() {
  window.dispatchEvent(new Event('gyan:works-with'))
}

/* ---------- 3D hover tooltip ---------- */
type Fn = () => void
export const tip = { text: '', x: 0, y: 0, show: false }
const subs = new Set<Fn>()
const emit = () => subs.forEach((f) => f())

export function subscribeTip(fn: Fn) {
  subs.add(fn)
  return () => {
    subs.delete(fn)
  }
}
export function showTip(text: string) {
  tip.text = text
  tip.show = true
  emit()
}
export function hideTip() {
  tip.show = false
  emit()
}
export function moveTip(x: number, y: number) {
  tip.x = x
  tip.y = y
  if (tip.show) emit()
}
