// Small deterministic helpers.
export function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
export function seededShuffle<T>(items: T[], seed: string): T[] {
  const a = [...items]
  let x = hash(seed) || 1
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0
    const j = x % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const shuffle = <T,>(items: T[]) => seededShuffle(items, String(Math.random()))
export const plural = (n: number, word: string, pl = `${word}s`) => `${n} ${n === 1 ? word : pl}`
export function parseDuration(d: string): number {
  const p = d.split(':').map(Number)
  return p.reduce((acc, n) => acc * 60 + n, 0)
}
export function formatMinutes(mins: number): string {
  if (mins < 60) return `${Math.round(mins)} min`
  const h = Math.floor(mins / 60)
  const m = Math.round(mins % 60)
  return m ? `${h} h ${m} min` : `${h} h`
}
