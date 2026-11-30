import { arrow, axes, box, circle, col, line, plot, svg, text } from './svg'

// 4-bit two's complement number wheel.
export const twosWheel = (() => {
  const cx = 300, cy = 160, r = 120
  let s = circle(cx, cy, r, { opacity: 0.35 })
  for (let n = 0; n < 16; n++) {
    const a = -Math.PI / 2 + (n * 2 * Math.PI) / 16
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r
    const v = n < 8 ? n : n - 16, tone = n < 8 ? col.blue : col.rose
    s += circle(x, y, 4, { fill: tone, color: tone })
    s += text(cx + Math.cos(a) * (r + 30), cy + Math.sin(a) * (r + 30) + 4, n.toString(2).padStart(4, '0'), { size: 10.5, weight: 600 })
    s += text(cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22) + 4, (v > 0 ? '+' : '') + v, { size: 11, color: tone, weight: 700 })
  }
  s += text(cx, cy - 6, '4-bit', { size: 11, opacity: 0.7 }) + text(cx, cy + 10, 'two\'s complement', { size: 11, opacity: 0.7 })
  s += text(470, 60, 'Counting up clockwise', { anchor: 'start', size: 10.5 }) + text(470, 76, 'adds 1 each step.', { anchor: 'start', size: 10.5 })
  s += text(470, 250, '0111 → 1000 jumps', { anchor: 'start', size: 10.5, color: col.rose }) + text(470, 266, 'from +7 to −8: overflow.', { anchor: 'start', size: 10.5, color: col.rose })
  return svg(620, 320, s)
})()

// Stack operations over time.
export const stackOps = (() => {
  const steps: [string, string[]][] = [['empty', []], ['push(3)', ['3']], ['push(7)', ['3', '7']], ['push(5)', ['3', '7', '5']], ['pop() → 5', ['3', '7']], ['peek() → 7', ['3', '7']]]
  let s = ''
  steps.forEach(([lab, items], i) => {
    const x = 20 + i * 100, base = 190
    s += line(x, 60, x, base) + line(x + 70, 60, x + 70, base) + line(x, base, x + 70, base)
    items.forEach((it, j) => { s += box(x + 6, base - 30 * (j + 1), 58, 26, it, { color: j === items.length - 1 ? col.gold : col.blue }) })
    if (items.length) s += text(x + 35, base - 30 * items.length - 10, 'top', { size: 10, color: col.gold })
    s += text(x + 35, base + 20, lab, { size: 10.5, weight: 600 })
    s += text(x + 35, base + 36, `top = ${items.length - 1}`, { size: 10, opacity: 0.7 })
  })
  return svg(620, 240, s)
})()

// Call stack for a recursive factorial.
export const callStack = (() => {
  const frames = ['main: print(fact(3))', 'fact(3): n = 3, waits for fact(2)', 'fact(2): n = 2, waits for fact(1)', 'fact(1): n = 1, returns 1']
  let s = ''
  frames.forEach((f, i) => { s += box(40, 200 - i * 44, 300, 36, f, { color: i === frames.length - 1 ? col.gold : col.purple, size: 11 }) })
  s += arrow(400, 210, 400, 80, { color: col.blue }) + text(400, 228, 'calls push', { size: 10.5 })
  s += arrow(520, 80, 520, 210, { color: col.green }) + text(520, 228, 'returns pop', { size: 10.5 })
  s += text(40, 256, 'Each frame holds the return address, parameters and local variables.', { anchor: 'start', size: 10.5, opacity: 0.8 })
  return svg(640, 270, s)
})()

// Weighted graph used in the Dijkstra lesson.
const N: Record<string, [number, number]> = { A: [60, 140], B: [220, 50], C: [220, 230], D: [400, 50], E: [400, 230], F: [540, 140] }
const E: [string, string, number][] = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 2]]
export function dijkstraGraph(highlight: string[] = []) {
  const on = (a: string, b: string) => highlight.some((h, i) => i > 0 && ((highlight[i - 1] === a && h === b) || (highlight[i - 1] === b && h === a)))
  let s = ''
  for (const [a, b, w] of E) {
    const [x1, y1] = N[a], [x2, y2] = N[b], hl = on(a, b)
    s += line(x1, y1, x2, y2, { color: hl ? col.gold : 'currentColor', width: hl ? 3 : 1.4, opacity: hl ? undefined : 0.6 })
    s += `<rect x="${(x1 + x2) / 2 - 10}" y="${(y1 + y2) / 2 - 10}" width="20" height="18" rx="4" fill="var(--panel, #1f1b26)"/>` + text((x1 + x2) / 2, (y1 + y2) / 2 + 4, String(w), { size: 11, weight: 700, color: hl ? col.gold : undefined })
  }
  for (const [n, [x, y]] of Object.entries(N)) s += circle(x, y, 18, { fill: highlight.includes(n) ? 'rgba(216,183,121,.25)' : 'rgba(126,168,213,.15)', color: highlight.includes(n) ? col.gold : col.blue }) + text(x, y + 5, n, { weight: 700, size: 13 })
  return svg(600, 280, s)
}

// Growth of common complexity classes.
export const bigOCurves = (() => {
  const x0 = 50, y0 = 250, w = 480, h = 220
  const fns: [string, (n: number) => number, string][] = [['O(1)', () => 1, col.green], ['O(log n)', n => Math.log2(Math.max(n, 1)), col.blue], ['O(n)', n => n, col.purple], ['O(n log n)', n => n * Math.log2(Math.max(n, 1)), col.gold], ['O(n²)', n => n * n, col.rose], ['O(2ⁿ)', n => 2 ** n, '#e58f6f']]
  let s = axes(x0, y0, w + 20, h + 10, 'input size n', 'time')
  fns.forEach(([lab, f, c], i) => {
    s += plot(x0, y0, w, h, n => Math.min(f(n), 64), 0.01, 16, 0, 64, { color: c })
    s += `<rect x="${x0 + w + 30}" y="${36 + i * 20}" width="11" height="11" rx="2" fill="${c}"/>` + text(x0 + w + 47, 46 + i * 20, lab, { anchor: 'start', size: 11 })
  })
  return svg(640, 270, s)
})()
