import { col, svg, text, line } from './content/lessons/svg'

// UML-style class diagram of the Skeleton Program. - private, # protected, + public.
function classBox(x: number, y: number, w: number, name: string, attrs: string[], methods: string[], tone: string) {
  const lh = 15, h1 = 26, h2 = attrs.length * lh + 10, h3 = methods.length * lh + 10
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h1 + h2 + h3}" rx="6" fill="${tone}" fill-opacity=".08" stroke="${tone}" stroke-width="1.4"/>`
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h1}" rx="6" fill="${tone}" fill-opacity=".22"/>`
  s += text(x + w / 2, y + 17, name, { weight: 700, size: 12.5 })
  s += line(x, y + h1, x + w, y + h1, { color: tone, width: 1 }) + line(x, y + h1 + h2, x + w, y + h1 + h2, { color: tone, width: 1 })
  attrs.forEach((a, i) => { s += text(x + 8, y + h1 + 16 + i * lh, a, { anchor: 'start', size: 10.5 }) })
  methods.forEach((m, i) => { s += text(x + 8, y + h1 + h2 + 16 + i * lh, m, { anchor: 'start', size: 10.5 }) })
  return { s, h: h1 + h2 + h3 }
}
// Aggregation: hollow diamond at the whole (x1, y1).
function agg(x1: number, y1: number, x2: number, y2: number, label: string, mult: string, lx: number, ly: number, mpos?: [number, number]) {
  const a = Math.atan2(y2 - y1, x2 - x1), d = 9, c = Math.cos(a), sn = Math.sin(a)
  const p = (k: number, n: number) => `${x1 + c * k - sn * n},${y1 + sn * k + c * n}`
  const dx = x1 + c * 2 * d, dy = y1 + sn * 2 * d
  return `<polygon points="${p(0, 0)} ${p(d, d * 0.6)} ${p(2 * d, 0)} ${p(d, -d * 0.6)}" fill="var(--panel, #1f1b26)" stroke="currentColor" stroke-width="1.4"/>` +
    line(dx, dy, x2, y2, { width: 1.4 }) + text(lx, ly, label, { size: 10.5, anchor: 'start', opacity: 0.8 }) +
    (mpos ? text(mpos[0], mpos[1], mult, { size: 10.5, weight: 700 }) : text(x2 - c * 16 - sn * 10, y2 - sn * 16 + c * 10 + 4, mult, { size: 10.5, weight: 700 }))
}

const game = classBox(14, 14, 236, 'Game', ['- Board: list of Pile', '- Players: list of Player', '- Discard: list of Tile', '- WhoseTurn: int', '- MaxScore: int', '- TurnsSinceMatch: int', '- GameOver: bool', '- GridSize: int'],
  ['+ PlayGame()', '- DisplayScores()', '- DisplayMenu()', '- GetChoice(): str', '- DisplayBoard()', '- DisplayDiscard()', '- ChoosePile(): int', '- GetIndex(x, y): int', '- UpdateWhoseTurn()', '- NoMoreTilesLeft(): bool', '- MaxScoreReached(): bool'], col.purple)
const pile = classBox(340, 14, 214, 'Pile', ['# Tiles: list of Tile', '# Max: int', '# Bonus: int  (never used)'], ['+ Add(T)', '+ GetSymbolOfTopTile(): str', '+ Remove(): Tile', '+ Empty(): bool', '+ GetNumberOfTiles(): int'], col.blue)
const player = classBox(340, 268, 214, 'Player', ['# Name: str', '# Score: int'], ['+ GetScore(): int', '+ GetName(): str', '+ ChangeScore(Change)'], col.gold)
const tile = classBox(626, 150, 160, 'Tile', ['# Symbol: str', '# Points: int'], ['+ GetPoints(): int', '+ GetSymbol(): str'], col.rose)

export const classDiagram = svg(800, 420, [
  game.s, pile.s, player.s, tile.s,
  agg(250, 70, 340, 70, 'Board', '1..*', 262, 62),
  agg(250, 320, 340, 320, 'Players', '*', 262, 312),
  agg(250, 225, 626, 225, 'Discard', '*', 300, 217),
  agg(554, 90, 690, 150, 'Tiles', '0..Max', 610, 104, [648, 140]),
  text(14, 412, '◇ aggregation: the parts are created outside and passed in   ·   - private   # protected   + public', { size: 10, opacity: 0.7, anchor: 'start' })
].join(''))
