import { arrow, box, circle, col, grid, line, path, svg, text } from './svg'

// Diagrams for AQA 7517 section 4.9 (communication and networking).
const lab = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'middle', size = 11) => text(x, y, s, { size, weight: 700, color: c, anchor })
const small = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end' = 'middle', c?: string) => text(x, y, s, { size: 10.5, anchor, color: c })
const bit = (x: number, y: number, b: string, c = col.gold) => circle(x, y, 9, { fill: c, color: c, opacity: 0.4 }) + text(x, y + 4, b, { size: 10.5, weight: 700 })

export const serialParallel = svg(620, 250, [
  lab(20, 20, 'Serial: one wire, one bit after another', col.blue, 'start'),
  box(30, 32, 90, 36, 'Sender'), box(500, 32, 90, 36, 'Receiver'), line(120, 50, 500, 50, { width: 2 }),
  ...'01001101'.split('').map((b, i) => bit(170 + 42 * i, 50, b)),
  lab(20, 100, 'Parallel: several wires, bits sent at the same time', col.purple, 'start'),
  box(30, 112, 90, 118, 'Sender', { color: col.purple }), box(500, 112, 90, 118, 'Receiver', { color: col.purple }),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => line(120, 120 + 14.5 * i, 500, 120 + 14.5 * i, { width: 1.2, opacity: 0.7 })),
  ...'01001101'.split('').map((b, i) => bit(300 + [0, 14, -10, 26, -18, 6, 34, -4][i], 120 + 14.5 * i, b, col.purple)),
  small(310, 246, 'Over a long cable the bits drift apart (skew) and wires interfere (crosstalk), so the receiver can misread the byte.')
].join(''))

// Asynchronous frame for 'A' (0100 0001), sent least significant bit first.
const cells = ['idle', 'start', 'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'stop', 'idle']
const lvls = [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1]
const cw = 46, hi = 60, lo = 110
export const asyncFrame = svg(620, 180, [
  path(lvls.map((v, i) => `${i === 0 ? 'M' : 'L'}${30 + cw * i} ${v ? hi : lo} L${30 + cw * (i + 1)} ${v ? hi : lo}`).join(' '), { color: col.blue, width: 2.4 }),
  ...cells.map((c, i) => text(30 + cw * i + cw / 2, 40, c, { size: 10.5, weight: c === 'start' || c === 'stop' ? 700 : 400, color: c === 'start' ? col.rose : c === 'stop' ? col.green : undefined })),
  ...lvls.map((v, i) => i > 0 && i < 11 ? text(30 + cw * i + cw / 2, 134, String(v), { size: 11, weight: 700 }) : ''),
  ...cells.map((_, i) => line(30 + cw * i, 50, 30 + cw * i, 120, { opacity: 0.15 })),
  small(24, hi + 4, '1', 'end'), small(24, lo + 4, '0', 'end'),
  `<rect x="${30 + cw * 2}" y="146" width="${cw * 8}" height="18" rx="4" fill="${col.gold}" fill-opacity=".18"/>`, small(30 + cw * 6, 159, "data bits: 'A' = 0100 0001, least significant bit first"),
  small(30 + cw * 1.5, 176, 'start bit: 1 → 0 edge', 'middle', col.rose), small(30 + cw * 10.5, 176, 'stop bit: back to 1', 'middle', col.green)
].join(''))

const pc = (x: number, y: number, l = 'PC', c = col.blue) => box(x - 24, y - 14, 48, 28, l, { color: c, size: 10.5 })
export const topologies = svg(620, 240, [
  lab(150, 20, 'Physical star', col.blue), box(115, 100, 70, 34, 'switch', { color: col.gold }),
  ...[[60, 50], [240, 50], [40, 190], [150, 210], [260, 190]].map(([x, y]) => line(150, 117, x, y, { opacity: 0.7 }) + pc(x, y)),
  small(150, 236, 'each device has its own cable to the switch'),
  lab(470, 20, 'Bus', col.purple), line(340, 120, 600, 120, { width: 3 }),
  `<rect x="332" y="112" width="8" height="16" fill="${col.rose}"/><rect x="600" y="112" width="8" height="16" fill="${col.rose}"/>`,
  ...[380, 440, 500, 560].map((x, i) => line(x, 120, x, i % 2 ? 160 : 80, { opacity: 0.7 }) + pc(x, i % 2 ? 174 : 66, 'PC', col.purple)),
  small(470, 214, 'one shared backbone cable; terminators (red) at both ends'),
  small(470, 230, 'only one device can transmit at a time')
].join(''))

export const csmaFlow = svg(620, 330, [
  box(220, 10, 180, 32, 'Data to send'), arrow(310, 42, 310, 60),
  box(190, 60, 240, 36, 'Listen: is the channel idle?', { color: col.purple }),
  arrow(430, 78, 470, 78), lab(450, 72, 'no', col.rose), box(470, 60, 140, 36, 'Wait a random time', { color: col.rose, size: 10.5 }), path('M540 60 L540 30 L400 30', { color: col.rose }), arrow(402, 30, 400, 30, { color: col.rose }),
  arrow(310, 96, 310, 122), lab(322, 112, 'yes', col.green, 'start'),
  box(170, 122, 280, 36, '(optional) send RTS, wait for CTS', { color: col.blue, size: 10.5 }), arrow(310, 158, 310, 182),
  box(220, 182, 180, 32, 'Transmit the frame', { color: col.gold }), arrow(310, 214, 310, 238),
  box(190, 238, 240, 36, 'ACK received from receiver?', { color: col.purple }),
  arrow(310, 274, 310, 298), lab(322, 290, 'yes', col.green, 'start'), box(250, 298, 120, 28, 'Done', { color: col.green }),
  path('M190 256 L60 256 L60 78 L186 78', { color: col.rose }), arrow(170, 78, 188, 78, { color: col.rose }), lab(68, 166, 'no ACK:', col.rose, 'start', 10.5), small(68, 181, 'wait a random', 'start', col.rose), small(68, 195, 'time, then retry', 'start', col.rose)
].join(''))

export const hiddenNode = svg(620, 200, [
  circle(160, 100, 120, { color: col.blue, dash: '5 4', opacity: 0.7 }), circle(460, 100, 120, { color: col.purple, dash: '5 4', opacity: 0.7 }),
  pc(160, 100, 'A'), pc(460, 100, 'C', col.purple), box(275, 82, 70, 36, 'WAP', { color: col.gold }),
  small(160, 30, "A's range", 'middle', col.blue), small(460, 30, "C's range", 'middle', col.purple),
  small(310, 150, 'The WAP is in both ranges, but A and C cannot hear each other:'),
  small(310, 166, 'both sense an idle channel and transmit, and their frames collide at the WAP.'),
  small(310, 186, 'RTS/CTS fixes this: the WAP\'s CTS is heard by both, so C waits while A sends.', 'middle', col.gold)
].join(''))

export const packetLayout = svg(620, 170, [
  `<rect x="20" y="50" width="330" height="46" fill="${col.blue}" fill-opacity=".18" stroke="${col.blue}"/>`,
  `<rect x="350" y="50" width="170" height="46" fill="${col.gold}" fill-opacity=".18" stroke="${col.gold}"/>`,
  `<rect x="520" y="50" width="80" height="46" fill="${col.rose}" fill-opacity=".18" stroke="${col.rose}"/>`,
  ...['source IP', 'destination IP', 'sequence no.', 'TTL / hops', 'protocol'].map((s, i) => line(20 + 66 * (i + 1), 50, 20 + 66 * (i + 1), 96, { opacity: i < 4 ? 0.4 : 0 }) + text(53 + 66 * i, 77, s, { size: 10 })),
  text(435, 77, 'payload (the data)', { size: 10.5, weight: 700 }), text(560, 77, 'checksum', { size: 10 }),
  lab(185, 40, 'Header', col.blue), lab(435, 40, 'Payload', col.gold), lab(560, 40, 'Trailer', col.rose),
  small(185, 118, 'where it is going, where it came from,'), small(185, 132, 'where it fits in the sequence, how long it may live'),
  small(435, 118, 'a slice of the file or message'), small(560, 118, 'detects corruption'), small(560, 132, 'in transit')
].join(''))

const router = (x: number, y: number, l: string) => `<circle cx="${x}" cy="${y}" r="18" style="fill:var(--panel)" stroke="${col.purple}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="18" fill="${col.purple}" fill-opacity=".22"/>` + text(x, y + 4, l, { size: 10.5, weight: 700 })
export const packetRoute = svg(620, 250, [
  pc(50, 125, 'Source'), pc(570, 125, 'Dest', col.green),
  ...[[180, 60, 300, 50], [180, 60, 250, 140], [180, 190, 250, 140], [180, 190, 320, 210], [300, 50, 430, 70], [250, 140, 430, 70], [250, 140, 420, 180], [320, 210, 420, 180], [430, 70, 420, 180]].map(([a, b, c, d]) => line(a, b, c, d, { opacity: 0.45 })),
  line(74, 120, 162, 64, { opacity: 0.45 }), line(74, 130, 162, 186, { opacity: 0.45 }), line(448, 74, 546, 120, { opacity: 0.45 }), line(438, 176, 546, 130, { opacity: 0.45 }),
  path('M74 118 L180 60 L300 50 L430 70 L546 118', { color: col.gold, width: 2.4 }), lab(300, 34, 'packet 1', col.gold),
  path('M74 128 L180 190 L320 210 L420 180 L546 132', { color: col.blue, width: 2.4 }), lab(320, 236, 'packet 2', col.blue),
  path('M74 124 L180 60 L250 140 L420 180 L546 128', { color: col.rose, width: 2, dash: '5 4' }), lab(196, 118, 'packet 3', col.rose, 'end'),
  router(180, 60, 'R1'), router(180, 190, 'R2'), router(300, 50, 'R3'), router(250, 140, 'R4'), router(320, 210, 'R5'), router(430, 70, 'R6'), router(420, 180, 'R7'),
  small(570, 160, 'reassembled in', 'middle'), small(570, 174, 'sequence order')
].join(''))

export const dnsLookup = svg(620, 250, [
  box(20, 100, 110, 44, 'Your browser'), box(230, 100, 130, 44, 'DNS resolver', { color: col.purple }),
  box(460, 20, 140, 36, 'root server', { color: col.faint, size: 10.5 }), box(460, 80, 140, 36, '.uk TLD server', { color: col.faint, size: 10.5 }), box(460, 140, 140, 36, 'authoritative server', { color: col.faint, size: 10.5 }),
  box(230, 200, 130, 40, 'Web server', { color: col.green }),
  arrow(130, 114, 228, 114, { color: col.gold }), small(180, 108, '1 www.bbc.co.uk?'),
  arrow(362, 106, 458, 40), small(400, 62, '2'), arrow(362, 118, 458, 98), small(408, 100, '3'), arrow(362, 130, 458, 156), small(400, 150, '4'),
  arrow(228, 134, 130, 134, { color: col.gold }), small(180, 150, '5 IP address'),
  arrow(76, 146, 228, 218, { color: col.green }), small(130, 200, '6 connect to the IP', 'middle', col.green),
  small(300, 30, 'Each server either answers or', 'middle'), small(300, 44, 'refers the resolver further down', 'middle'), small(300, 58, 'the hierarchy. Answers are cached.', 'middle')
].join(''))

export const encryptionPic = svg(620, 260, [
  lab(20, 22, 'Symmetric: one shared secret key', col.blue, 'start'),
  box(20, 36, 90, 34, 'plaintext', { size: 10.5 }), arrow(110, 53, 160, 53), box(160, 36, 90, 34, 'encrypt', { color: col.blue }), arrow(250, 53, 300, 53),
  box(300, 36, 100, 34, 'ciphertext', { color: col.rose, size: 10.5 }), arrow(400, 53, 450, 53), box(450, 36, 80, 34, 'decrypt', { color: col.blue }), arrow(530, 53, 560, 53), small(588, 57, 'plaintext'),
  small(205, 86, 'key K', 'middle', col.gold), small(490, 86, 'same key K', 'middle', col.gold),
  small(310, 108, 'Problem: how do you get K to the other person without it being intercepted?', 'middle', col.rose),
  lab(20, 146, 'Asymmetric: a key pair for the receiver', col.purple, 'start'),
  box(20, 160, 90, 34, 'plaintext', { size: 10.5 }), arrow(110, 177, 160, 177), box(160, 160, 90, 34, 'encrypt', { color: col.purple }), arrow(250, 177, 300, 177),
  box(300, 160, 100, 34, 'ciphertext', { color: col.rose, size: 10.5 }), arrow(400, 177, 450, 177), box(450, 160, 80, 34, 'decrypt', { color: col.purple }), arrow(530, 177, 560, 177), small(588, 181, 'plaintext'),
  small(205, 210, "receiver's PUBLIC key", 'middle', col.gold), small(490, 210, "receiver's PRIVATE key", 'middle', col.gold),
  small(310, 236, 'Anyone can lock with the public key; only the private-key holder can unlock.', 'middle', col.green),
  small(310, 252, 'The private key never travels, so there is no key-distribution problem.', 'middle', col.green)
].join(''))

export const signaturePic = svg(620, 315, [
  lab(20, 124, 'Sender', col.blue, 'start'), lab(400, 124, 'Receiver', col.green, 'start'),
  box(20, 40, 90, 32, 'message', { size: 10.5 }), arrow(110, 56, 138, 56), box(140, 40, 60, 32, 'hash', { color: col.purple, size: 10.5 }), arrow(200, 56, 218, 56), box(220, 40, 70, 32, 'digest', { size: 10.5 }),
  arrow(255, 72, 255, 94), box(180, 96, 150, 44, '', { color: col.blue }), text(255, 114, "encrypt with sender's", { size: 10 }), text(255, 129, 'PRIVATE key', { size: 10, weight: 700 }),
  arrow(255, 140, 255, 162), box(200, 164, 110, 32, 'signature', { color: col.gold, size: 10.5 }),
  path('M65 40 L65 24 L445 24 L445 36', { color: col.faint }), arrow(445, 30, 445, 38), small(255, 18, 'message sent as normal', 'middle'),
  arrow(310, 180, 398, 180, { color: col.gold }), small(354, 172, 'signature', 'middle', col.gold),
  box(400, 40, 90, 32, 'message', { size: 10.5 }), arrow(490, 56, 508, 56), box(510, 40, 60, 32, 'hash', { color: col.purple, size: 10.5 }), arrow(540, 72, 540, 94), box(500, 96, 90, 32, 'digest A', { size: 10.5 }),
  box(400, 164, 90, 32, 'signature', { color: col.gold, size: 10.5 }), arrow(445, 196, 445, 212), box(380, 214, 150, 44, '', { color: col.green }), text(455, 232, "decrypt with sender's", { size: 10 }), text(455, 247, 'PUBLIC key', { size: 10, weight: 700 }),
  arrow(530, 236, 543, 236), box(545, 221, 70, 30, 'digest B', { size: 10.5 }),
  line(565, 128, 565, 219, { dash: '4 3', opacity: 0.7 }), small(560, 178, 'compare', 'end'),
  lab(310, 286, 'A = B: the message is unchanged and it came from the sender', col.green, 'middle', 10.5),
  small(310, 304, 'A ≠ B: altered in transit, or not from them', 'middle', col.rose)
].join(''))

export const tcpStack = svg(680, 280, [
  ...([['Application', 'HTTP, HTTPS, FTP, SMTP,', 'POP3, IMAP, SSH', col.gold], ['Transport', 'TCP / UDP: port numbers,', 'segments, reliability', col.green], ['Network (Internet)', 'IP: IP addresses,', 'routing packets', col.blue], ['Link', 'Ethernet / Wi-Fi: MAC', 'addresses, physical link', col.purple]] as string[][]).map(([n, d1, d2, c], i) =>
    box(20, 20 + 60 * i, 150, 44, n, { color: c, size: 11 }) + small(180, 38 + 60 * i, d1, 'start') + small(180, 53 + 60 * i, d2, 'start')),
  ...[0, 1, 2].map(i => arrow(95, 64 + 60 * i, 95, 80 + 60 * i)),
  ...[
    [[500, 'data', col.gold]],
    [[460, 'TCP hdr', col.green], [530, 'data', col.gold]],
    [[420, 'IP hdr', col.blue], [490, 'TCP hdr', col.green], [560, 'data', col.gold]],
    [[380, 'frame hdr', col.purple], [450, 'IP hdr', col.blue], [520, 'TCP hdr', col.green], [590, 'data', col.gold], [660, 'trl', col.purple]]
  ].map((row, i) => (row as [number, string, string][]).map(([x, l, c]) => `<rect x="${x - 33}" y="${74 + 60 * i - 54}" width="${l === 'trl' ? 30 : 66}" height="26" rx="4" fill="${c}" fill-opacity=".22" stroke="${c}"/>` + text(l === 'trl' ? x - 18 : x, 74 + 60 * i - 37, l, { size: 9.5 })).join('')),
  small(340, 268, 'Going down, each layer wraps the data in its own header (encapsulation); the receiver unwraps in reverse.', 'middle')
].join(''))

export const subnetGrid = svg(620, 170, [
  grid(20, 30, 'Finding the network ID: IP address AND subnet mask', ['', 'Octet 1', 'Octet 2', 'Octet 3', 'Octet 4'], [
    ['IP 192.168.10.37', '11000000', '10101000', '00001010', '00100101'],
    ['Mask 255.255.255.0', '11111111', '11111111', '11111111', '00000000'],
    ['AND → network', '11000000', '10101000', '00001010', '00000000'],
    ['= 192.168.10.0', '192', '168', '10', '0']
  ], [140, 110, 110, 110, 110], { hl: [2, 3] })
].join(''))

export const natPic = svg(620, 220, [
  pc(70, 50, '.1.10'), pc(70, 120, '.1.11'), pc(70, 190, '.1.12'),
  ...[50, 120, 190].map(y => line(94, y, 200, 120, { opacity: 0.6 })),
  box(200, 92, 150, 56, 'Router (NAT)', { color: col.gold }), small(275, 168, 'private side: 192.168.1.1', 'middle'), small(275, 184, 'public IP: 81.2.69.160', 'middle', col.gold),
  line(350, 120, 440, 120, { width: 2 }), box(440, 96, 150, 48, 'Web server', { color: col.green }), small(515, 160, '151.101.0.81:443', 'middle'),
  grid(370, 22, 'NAT table', ['Private', 'Public'], [['192.168.1.10:51000', '81.2.69.160:62001'], ['192.168.1.11:51000', '81.2.69.160:62002']], [120, 120])
].join(''))

export const firewallPic = svg(620, 300, [
  box(20, 50, 100, 100, 'Internet', { color: col.faint }), box(250, 40, 120, 120, 'Firewall', { color: col.gold }), box(500, 50, 100, 100, 'LAN', { color: col.green }),
  arrow(120, 75, 248, 75, { color: col.green }), small(185, 69, 'to port 443', 'middle', col.green), arrow(372, 75, 498, 75, { color: col.green }), small(435, 69, 'allowed', 'middle', col.green),
  arrow(120, 100, 248, 100, { color: col.rose }), small(185, 94, 'to port 23 (Telnet)', 'middle', col.rose), small(382, 104, '✕ dropped', 'start', col.rose),
  arrow(120, 125, 248, 125, { color: col.rose }), small(185, 119, 'from 203.0.113.9', 'middle', col.rose), small(382, 129, '✕ dropped', 'start', col.rose),
  grid(135, 200, 'Packet-filtering rules (checked top to bottom)', ['Rule', 'Source IP', 'Dest port', 'Action'], [['1', '203.0.113.9', 'any', 'deny'], ['2', 'any', '443', 'allow'], ['3', 'any', 'any', 'deny']], [50, 120, 90, 90])
].join(''))

export const dhcpPic = svg(620, 230, [
  box(40, 12, 160, 36, 'New device (client)', { size: 11 }), box(420, 12, 160, 36, 'DHCP server', { color: col.purple, size: 11 }),
  line(120, 48, 120, 222, { dash: '4 4', opacity: 0.5 }), line(500, 48, 500, 222, { dash: '4 4', opacity: 0.5 }),
  arrow(120, 82, 498, 82, { color: col.gold }), small(310, 75, '1 Discover (broadcast): is there a DHCP server?', 'middle', col.gold),
  arrow(500, 122, 122, 122, { color: col.blue }), small(310, 115, '2 Offer: you can have 192.168.1.23 for 24 hours', 'middle', col.blue),
  arrow(120, 162, 498, 162, { color: col.gold }), small(310, 155, '3 Request: I accept 192.168.1.23', 'middle', col.gold),
  arrow(500, 202, 122, 202, { color: col.green }), small(310, 195, '4 Acknowledge: confirmed, plus mask, gateway, DNS', 'middle', col.green)
].join(''))

export const restPic = svg(620, 200, [
  box(20, 64, 110, 56, 'Browser', { color: col.blue }), box(250, 64, 130, 56, 'Web server (API)', { color: col.purple, size: 11 }), box(490, 64, 110, 56, 'Database', { color: col.green }),
  arrow(130, 80, 248, 80, { color: col.gold }), small(189, 72, 'GET /api/students/42', 'middle', col.gold),
  arrow(248, 104, 132, 104, { color: col.green }), small(189, 120, '200 OK + JSON', 'middle', col.green),
  arrow(380, 80, 488, 80, { color: col.gold }), small(434, 72, 'SELECT … id = 42', 'middle', col.gold),
  arrow(488, 104, 382, 104, { color: col.green }), small(434, 120, 'matching row', 'middle', col.green),
  small(310, 158, 'GET → SELECT  ·  POST → INSERT  ·  PUT → UPDATE  ·  DELETE → DELETE', 'middle', col.gold),
  small(310, 180, 'Response body: {"id": 42, "name": "Sam", "form": "13B"}', 'middle')
].join(''))
