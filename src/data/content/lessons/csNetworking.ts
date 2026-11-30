import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { asyncFrame, csmaFlow, dnsLookup, hiddenNode, packetLayout, packetRoute, serialParallel, topologies } from './csNetDiagrams'

// AQA 7517 section 4.9 Fundamentals of communication and networking, part 1 (4.9.1–4.9.3.1).
// Taught from scratch in full depth, in the l-mrev-parametric format, building to exam-style questions.

const T1 = 'cs-networks-1', T2 = 'cs-networks-2', T3 = 'cs-networks-3', T4 = 'cs-networks-4'

export const csNetworkLessons1: Lesson[] = [
  {
    id: 'l-cs-comm', topicId: T1, subject: 'cs', title: 'Communication: serial, parallel, synchronous, asynchronous and data rates', minutes: 75, mode: 'learn',
    intro: 'How do bits actually get from one device to another? This lesson covers serial and parallel transmission (and why serial won), synchronous and asynchronous transmission with start and stop bits, and the measurements AQA asks about: baud rate, bit rate, bandwidth, latency and protocols, with the calculations that go with them.',
    blocks: [
      spec(
        'Define serial and parallel transmission methods and discuss the advantages of serial over parallel transmission (4.9.1.1)',
        'Define and compare synchronous and asynchronous data transmission (4.9.1.2)',
        'Describe the purpose of start and stop bits in asynchronous data transmission (4.9.1.2)',
        'Define baud rate, bit rate, bandwidth, latency and protocol (4.9.1.3)',
        'Differentiate between baud rate and bit rate; understand the relationship between bit rate and bandwidth; calculate bit rate from baud rate and bits per signal (4.9.1.3)'
      ),
      keyterms([
        ['Serial transmission', 'Bits are sent one after another along a single wire (or pair of wires).'],
        ['Parallel transmission', 'Several bits are sent at the same time, each along its own wire.'],
        ['Skew', 'In parallel transmission, bits sent together arrive at slightly different times because the wires are not identical.'],
        ['Crosstalk', 'Interference between signals in wires that run close together.'],
        ['Synchronous transmission', 'Data is sent in a continuous stream with sender and receiver kept in step by a shared clock signal (or timing in the data).'],
        ['Asynchronous transmission', 'Data is sent one character (byte) at a time, each framed by a start bit and a stop bit; there is no shared clock.'],
        ['Baud rate', 'The number of signal changes per second.'],
        ['Bit rate', 'The number of bits transmitted per second (bps).'],
        ['Bandwidth', 'The range of frequencies a channel can carry; the higher it is, the higher the bit rate it can support.'],
        ['Latency', 'The time delay between a signal being sent and it being received.'],
        ['Protocol', 'A set of agreed rules for how data is transmitted between devices.']
      ]),
      prior(
        ['How many bits are in a byte?', '8'],
        ['How many different values can 4 bits represent?', '2⁴ = 16'],
        ['Convert 01000001 to denary. Which ASCII character is it?', '65, the letter A'],
        ['Write 3 × 10⁶ bytes in bits.', '24 × 10⁶ bits'],
        ['What does "Mbps" stand for?', 'Megabits per second (10⁶ bits per second)']
      ),

      h('Section 1: serial and parallel transmission'),
      p('In **serial** transmission the bits travel one after another down a single wire. In **parallel** transmission there is one wire per bit (often 8 or more), so a whole byte can travel at once. At first glance parallel looks 8 times faster. In practice, almost all modern links (USB, SATA, PCI Express, Ethernet) are serial. The reason is what happens over distance and at high speed.'),
      diagram(serialParallel, 'Serial sends the bits of 01001101 in turn on one wire. Parallel sends them together on eight wires, but they arrive at slightly different times (skew).'),
      table(['Problem with parallel', 'Why it happens', 'Effect'], [
        ['Skew', 'Each wire has a slightly different length and resistance, so the bits of one byte arrive at slightly different times', 'At high clock speeds or over long cables, bits from one byte can be read with the next: the data is corrupted'],
        ['Crosstalk', 'Signals in neighbouring wires interfere with each other electromagnetically', 'Bits flip; worse as wires get longer and frequencies higher'],
        ['Cost and size', 'Needs many wires and wide connectors', 'Thick, expensive cables']
      ]),
      table(['Advantages of serial over parallel', ''], [
        ['No skew', 'Only one wire carries data, so the bits cannot drift apart'],
        ['Less crosstalk', 'Fewer wires means less interference'],
        ['Higher speeds possible', 'Because there is no skew, the clock rate can be pushed much higher, so serial can actually be faster overall'],
        ['Longer distances', 'Signals stay reliable over longer cables'],
        ['Cheaper', 'Fewer wires, smaller connectors']
      ]),
      p('Parallel is still used over very short distances, such as the buses inside a processor or between the CPU and RAM on a motherboard, where the wires are a few centimetres long and skew is small.'),
      watch('A common 3-mark question: "Explain why serial transmission is used rather than parallel for connecting a printer 5 m away." You need the problem (skew/crosstalk), why it happens (bits on different wires arrive at different times), and the consequence (data corrupted at high speed or over distance).'),

      h('Section 2: synchronous and asynchronous transmission'),
      p('The receiver must know **when** to read each bit. There are two ways to agree on timing.'),
      table(['', 'Synchronous', 'Asynchronous'], [
        ['Timing', 'Sender and receiver share a clock (a separate clock line, or timing recovered from the data)', 'No shared clock: each character is self-contained'],
        ['Unit of data', 'A continuous stream of bits (or large blocks)', 'One character (byte) at a time, with gaps allowed between'],
        ['Extra bits', 'Very few', 'A start bit and a stop bit (and sometimes a parity bit) for every byte'],
        ['Efficiency', 'High', 'Lower: at least 2 extra bits per 8 data bits'],
        ['Typical use', 'Inside a computer (CPU and memory), high-speed links', 'Keyboard to PC, simple serial devices, where data arrives irregularly']
      ]),
      p('**Start and stop bits.** In asynchronous transmission the line sits at 1 when idle. The **start bit** is a 0: the change from 1 to 0 tells the receiver a character is beginning, and it starts its own clock so it samples the next 8 bits at the right times. The **stop bit** is a 1: it returns the line to idle, marks the end of the character, and gives the receiver time to process it before the next start bit.'),
      diagram(asyncFrame, "An asynchronous frame for the letter A. The 1 → 0 edge of the start bit synchronises the receiver's clock for just this one character."),
      ex('Example 2.1: efficiency of asynchronous transmission', 'A device sends text asynchronously using 1 start bit, 8 data bits and 1 stop bit per character, at a bit rate of 9600 bps. How many characters per second can it send, and what percentage of the bits carry data?',
        ['Each character uses 1 + 8 + 1 = 10 bits.', 'Characters per second = 9600 ÷ 10 = 960', 'Data bits = 8 of every 10 = 80%'],
        '960 characters per second; 80%'),
      mistake('Saying that asynchronous transmission "has no clock". Both ends have clocks running at an agreed rate; what is missing is a **shared** clock signal. The start bit synchronises the receiver\'s clock to the sender for each character.'),
      tryIt(mcq('lnc-1', T1, 1, 'What is the purpose of the start bit in asynchronous transmission?', ['It signals the start of a character and synchronises the receiver\'s clock', 'It checks the data for errors', 'It identifies the sender', 'It sets the baud rate'], 'The 1 → 0 change wakes the receiver and starts its timing for this character.')),
      exercise('Exercise A · Serial, parallel, synchronous and asynchronous', [
        q('Define serial transmission and parallel transmission.', ['Serial: bits sent one at a time along a single wire', 'Parallel: several bits sent simultaneously along several wires']),
        q('Explain two reasons why serial transmission is preferred for a 3 m cable to a printer.', ['No skew: bits cannot arrive out of step, so higher speeds are reliable', 'Less crosstalk/interference, and fewer wires so cheaper']),
        q('A keyboard sends characters asynchronously. Explain why asynchronous transmission is suitable.', 'Keystrokes are irregular, with gaps between them; each character can be sent on its own with start/stop bits and no continuous clock is needed'),
        q('Using 1 start bit, 1 stop bit and 1 parity bit with 8 data bits, how many characters per second can be sent at 4400 bps?', '4400 ÷ 11 = 400', undefined, 'P'),
        q('Explain why parallel transmission is still used for the address bus inside a computer.', 'The distance is very short (centimetres), so skew and crosstalk are negligible, and moving many bits at once gives high throughput', undefined, 'E')
      ]),

      h('Section 3: baud rate, bit rate, bandwidth, latency and protocols'),
      p('**Baud rate** counts signal changes per second. **Bit rate** counts bits per second. They are equal only if each signal change carries exactly one bit. If the signal can take more than two levels, each change can carry several bits: with 4 voltage levels, each signal represents 2 bits (00, 01, 10, 11); with 16 levels, 4 bits.'),
      table(['Signal levels', 'Bits per signal', 'Bit rate at 1000 baud'], [['2', '1', '1000 bps'], ['4', '2', '2000 bps'], ['8', '3', '3000 bps'], ['16', '4', '4000 bps']]),
      p('So **bit rate = baud rate × number of bits per signal**, and the number of bits per signal is log₂(number of levels).'),
      ex('Example 3.1', 'A modem operates at 2400 baud and each signal change encodes one of 16 different values. What is its bit rate?',
        ['16 values need log₂ 16 = 4 bits per signal', 'Bit rate = 2400 × 4'],
        '9600 bps'),
      ex('Example 3.2: transmission time', 'How long does it take to send a 2.5 MB file over a link with a bit rate of 10 Mbps? (1 MB = 10⁶ bytes.)',
        ['File size in bits: 2.5 × 10⁶ × 8 = 20 × 10⁶ bits', 'Time = bits ÷ bit rate = 20 × 10⁶ ÷ 10 × 10⁶'],
        '2 seconds'),
      tryIt(num('lnc-2', T1, 2, 'A signal has 8 possible voltage levels and a baud rate of 3000. Find the bit rate (bps).', 9000, 0.5, '8 levels = 3 bits per signal; 3000 × 3 = 9000 bps.', 'bps')),
      p('**Bandwidth** is the range of frequencies a channel can transmit, measured in hertz. A wider range of frequencies lets the signal change faster, so **bit rate is directly proportional to bandwidth**: double the bandwidth and the maximum bit rate doubles. In everyday language people say "bandwidth" for bit rate, but in the exam keep them separate.'),
      p('**Latency** is the delay between sending and receiving, caused by distance (signals travel at a finite speed), processing at routers, and queueing. It is different from bit rate: a satellite link might carry many megabits per second but have a latency of over half a second, which matters for video calls and online games.'),
      p('A **protocol** is a set of rules that both ends agree on: how bits are represented, the speed, the order of fields, how errors are detected and what to do when they are. Without agreed protocols, devices from different manufacturers could not communicate.'),
      watch('"Differentiate between baud rate and bit rate" needs both definitions and the link: bit rate can be higher than baud rate when more than one bit is encoded per signal change.'),
      exercise('Exercise B · Rates and definitions', [
        q('Define baud rate and bit rate, and explain when they are equal.', ['Baud rate: signal changes per second', 'Bit rate: bits per second', 'Equal when each signal change represents exactly 1 bit (2 levels)']),
        q('A connection has a baud rate of 1200 and uses 4 signal levels. Find the bit rate.', '2400 bps'),
        q('How long does it take to send 600 MB at 40 Mbps? (1 MB = 10⁶ bytes)', '120 s'),
        q('A link has 1500 baud and a bit rate of 6000 bps. How many different signal levels does it use?', '4 bits per signal → 16 levels', undefined, 'P'),
        q('Explain the difference between bandwidth and latency, using an example where one is good and the other poor.', 'Bandwidth: range of frequencies, limits bit rate; latency: delay. A satellite link has high bandwidth but high latency, so downloads are fast but video calls lag', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('Data can be transmitted using serial or parallel transmission.\n(a) Describe parallel transmission. [1]\n(b) Explain why serial transmission is used for most connections between devices, even though parallel can send several bits at once. [3]', 4,
        ['(a) Multiple bits sent simultaneously over several wires (1)', '(b) Parallel suffers from skew: bits on different wires arrive at different times (1)', '(b) ...which becomes worse with distance and higher frequencies, corrupting data (1)', '(b) Serial avoids skew/crosstalk so can run at higher frequencies / over longer distances / uses fewer wires so cheaper (1)'],
        'Name the effect (skew), explain the cause, and give the consequence.'),
      exam('A computer sends data to a device using asynchronous serial transmission.\n(a) Describe the purpose of the start bit and the stop bit. [2]\n(b) The link has a baud rate of 2000 and each signal represents 2 bits. Calculate the bit rate. [1]\n(c) Each character uses 1 start bit, 8 data bits and 1 stop bit. Calculate how many characters can be sent per second. [1]', 4,
        ['(a) Start bit: signals the start of a character / synchronises the receiver\'s clock (1)', '(a) Stop bit: signals the end of the character / returns line to idle / gives time to process before the next start bit (1)', '(b) 4000 bps (1)', '(c) 400 characters per second (1)']),
      exercise('Mixed exercise', [
        q('State what is meant by a protocol and give one thing a protocol might specify.', 'A set of rules for communication; e.g. bit rate, error checking method, format of data, handshaking'),
        q('A 30 MB video (1 MB = 10⁶ bytes) is sent in 6 s. Find the bit rate in Mbps.', '40 Mbps'),
        q('Explain why increasing the bandwidth of a connection allows a higher bit rate.', 'Wider frequency range lets the signal change more often per second, so more bits can be sent per second (bit rate ∝ bandwidth)', undefined, 'P'),
        q('Compare synchronous and asynchronous transmission in terms of efficiency, and explain the difference.', 'Synchronous is more efficient: no start/stop bits per byte; asynchronous adds at least 2 bits per 8, so ≤ 80% of bits carry data', undefined, 'E')
      ])
    ],
    summary: [
      'Serial: one bit at a time on one wire. Parallel: several bits at once on several wires',
      'Parallel suffers skew and crosstalk over distance and at high speed, so serial is faster and cheaper in practice',
      'Synchronous: shared clock, continuous stream, efficient. Asynchronous: one byte at a time with start (0) and stop (1) bits',
      'Start bit synchronises the receiver; stop bit ends the character and returns the line to idle',
      'Bit rate = baud rate × bits per signal; bits per signal = log₂(levels)',
      'Bit rate is proportional to bandwidth; latency is delay, not speed',
      'A protocol is an agreed set of rules for communication'
    ],
    checks: [mcq('lc-nc-1', T1, 2, 'Bit rate is greater than baud rate when…', ['each signal change encodes more than one bit', 'transmission is serial', 'latency is low', 'start and stop bits are used'], 'Bit rate = baud × bits per signal.')],
    quiz: [
      mcq('lq-nc-1', T1, 1, 'Skew is a problem in…', ['parallel transmission', 'serial transmission', 'wireless networks only', 'synchronous transmission only'], 'Bits on different wires arrive at different times.'),
      num('lq-nc-2', T1, 2, '2400 baud, 16 signal levels. Bit rate (bps)?', 9600, 0.5, '4 bits per signal.', 'bps'),
      num('lq-nc-3', T1, 2, 'Characters per second at 9600 bps with 1 start, 8 data, 1 stop bit?', 960, 0.5, '9600 ÷ 10.'),
      mcq('lq-nc-4', T1, 1, 'The stop bit in asynchronous transmission is…', ['a 1 that returns the line to idle', 'a 0 that starts the receiver\'s clock', 'a parity bit', 'only used in synchronous transmission'], 'Idle is 1; the stop bit returns to it.'),
      num('lq-nc-5', T1, 2, 'Seconds to send 2.5 MB (10⁶ bytes per MB) at 10 Mbps?', 2, 0.01, '20 × 10⁶ bits ÷ 10 × 10⁶ bps.', 's'),
      short('lq-nc-6', T1, 2, 'Explain the difference between bandwidth and latency.', ['Bandwidth: the range of frequencies a channel carries, which limits the bit rate', 'Latency: the time delay between sending and receiving'], 'Fast connections can still have high latency.', 2)
    ]
  },

  {
    id: 'l-cs-topology', topicId: T2, subject: 'cs', title: 'Network topologies, peer-to-peer and client–server', minutes: 60, mode: 'learn',
    intro: 'How are computers in a network connected, and who provides the services? This lesson covers physical star and bus topologies, the difference between physical and logical topology, and peer-to-peer versus client–server networking, with the trade-offs that exam questions ask you to weigh up.',
    blocks: [
      spec(
        'Understand and explain the operation of a physical star topology and a physical bus topology; compare them (4.9.2.1)',
        'Differentiate between the physical star topology and the logical bus network topology (a physical star can behave as a logical bus) (4.9.2.1)',
        'Explain peer-to-peer and client–server networking, and the use of each (4.9.2.2)'
      ),
      keyterms([
        ['Topology', 'The arrangement of devices and links in a network.'],
        ['Physical topology', 'How the devices are actually cabled together.'],
        ['Logical topology', 'How data actually flows between devices, regardless of the cabling.'],
        ['Star topology', 'Each device has its own cable to a central switch (or hub).'],
        ['Bus topology', 'All devices are connected to a single shared backbone cable with a terminator at each end.'],
        ['Switch', 'A device at the centre of a star that sends each frame only to the device it is addressed to (using MAC addresses).'],
        ['Client–server', 'Clients request services from dedicated, centrally managed servers.'],
        ['Peer-to-peer', 'All computers have equal status; each can act as both client and server.']
      ]),
      prior(['What is a LAN?', 'A local area network: connects devices over a small geographical area, e.g. one building'], ['What does a server do?', 'Provides a service (files, printing, web pages, email) to other computers'], ['Name a hardware device that connects computers in a home network.', 'A router / switch / wireless access point']),

      h('Section 1: star and bus topologies'),
      diagram(topologies, 'In a physical star, every device has its own link to a central switch. In a bus, all devices share one backbone cable, so only one can transmit at a time.'),
      p('**Star.** Each device is connected by its own cable to a central switch. The switch reads the destination MAC address on each frame and forwards it only down the cable to that device. Two pairs of devices can therefore communicate at the same time without interfering.'),
      p('**Bus.** All devices connect to one shared backbone cable. A frame sent by any device travels along the whole cable and every device sees it; each checks whether the frame is addressed to it. Terminators at each end absorb the signal so it does not reflect back and corrupt later frames. Only one device can transmit at a time: if two transmit together, the signals collide.'),
      table(['', 'Star', 'Bus'], [
        ['Failure of one cable', 'Only that device is affected', 'A break in the backbone stops the whole network'],
        ['Failure of the centre', 'The switch is a single point of failure: the whole network stops', 'No central device to fail'],
        ['Performance', 'Good: switch sends data only where needed, no collisions on separate links', 'Degrades as traffic grows: collisions and shared capacity'],
        ['Security', 'Better: data only goes to the intended device', 'Every device sees every frame'],
        ['Cost', 'More cable and a switch', 'Less cable, cheap to set up'],
        ['Adding devices', 'Easy: plug into a spare switch port', 'Easy but each one adds traffic to the shared cable']
      ]),
      h('Section 2: physical star, logical bus'),
      p('The physical topology is about cables; the logical topology is about how data flows. A network can be wired as a **physical star** but behave as a **logical bus**. This happens when the central device is a **hub** rather than a switch: a hub simply repeats every frame out of every port. So every device receives every frame and only one can usefully transmit at a time, exactly like a bus, even though each has its own cable to the centre.'),
      problem('Wireless networks behave like a logical bus too: every device in range receives every transmission on the channel, which is why wireless needs collision avoidance (next lesson).'),
      watch('"Explain how a physical star can operate as a logical bus" needs: the centre broadcasts each frame to all devices (e.g. a hub), each device checks the address, and only one device can transmit at a time.'),

      h('Section 3: peer-to-peer and client–server networking'),
      table(['', 'Client–server', 'Peer-to-peer'], [
        ['Roles', 'Dedicated servers provide services; clients request them', 'Every computer is equal and can share its own resources'],
        ['Management', 'Central: accounts, security, backups and updates managed on the server', 'Each user manages their own computer'],
        ['Security', 'Strong, centrally enforced', 'Weaker, depends on each machine'],
        ['Cost', 'Servers and a network manager cost money', 'Cheap: no server needed'],
        ['Failure', 'If the server fails, its service is unavailable', 'No single point of failure for the whole network'],
        ['Suits', 'Schools, businesses, websites', 'Small home networks; file sharing between many users (e.g. BitTorrent)']
      ]),
      p('Large-scale peer-to-peer file sharing works well because a popular file is stored on many peers: a downloader takes different pieces from many peers at once, so the load is spread and download speeds rise as more people share. The downsides are that no one controls what is shared (legal and malware risks) and availability depends on peers being online.'),
      tryIt(mcq('lnt-1', T2, 2, 'A network is cabled as a star with a hub in the centre. Its logical topology is…', ['bus', 'star', 'peer-to-peer', 'client–server'], 'A hub repeats every frame to every port, so data flows as on a bus.')),
      exercise('Exercise · Topologies and network models', [
        q('Describe the operation of a physical star topology using a switch.', 'Each device has its own cable to the switch; the switch reads the destination MAC address of each frame and forwards it only to that port'),
        q('Give two advantages of a star over a bus.', ['A cable failure only affects one device', 'Better performance/fewer collisions; more secure as frames go only to the recipient']),
        q('State one situation where a peer-to-peer network is more suitable than client–server, and justify it.', 'A small home network: few devices, no need for central management, cheaper with no server'),
        q('Explain why terminators are needed on a bus network.', 'To absorb the signal at the ends of the cable so it does not reflect back along the bus and interfere with/corrupt other transmissions', undefined, 'P'),
        q('A school is deciding between client–server and peer-to-peer for 300 computers. Evaluate the options.', 'Client–server: central accounts, security, backups, software installs and monitoring; cost of servers and staff justified at this scale. Peer-to-peer would be unmanageable and insecure for 300 users.', undefined, 'E')
      ]),
      exam('A small office has eight computers connected in a physical star topology.\n(a) Explain how data is sent from one computer to another in this topology when the central device is a switch. [2]\n(b) Explain how the same network could operate as a logical bus. [2]\n(c) The office is considering a client–server model. Discuss the advantages and disadvantages for the office. [4]', 8,
        ['(a) Each computer has its own connection to the switch (1)', '(a) The switch forwards the frame only to the computer it is addressed to, using its MAC address (1)', '(b) If the central device broadcasts each frame to every computer (e.g. a hub) (1)', '(b) every computer receives every frame / only one can transmit at a time, as on a bus (1)', '(c) Advantages, e.g. centralised backups; central security/user accounts; easier software updates (max 2)', '(c) Disadvantages, e.g. cost of server/specialist staff; server is a single point of failure (max 2)'],
        'In "discuss" questions balance both sides, and relate your points to the context (a small office).'),
      link('PMT\'s Advanced notes for 9.2 Networking cover these topics too: open them from the Notes tab on this topic.')
    ],
    summary: ['Star: own cable to a central switch; robust to cable faults, but the switch is a single point of failure', 'Bus: one shared backbone with terminators; cheap, but one break stops it and collisions slow it', 'Physical = cabling; logical = how data flows. A star with a hub is a logical bus', 'Client–server: central control, security, backups; costly, server can fail', 'Peer-to-peer: equal peers, cheap, decentralised; weaker security and management'],
    checks: [mcq('lc-nt-1', T2, 1, 'In a bus network, a break in the backbone cable…', ['stops the whole network', 'affects only one device', 'has no effect', 'only affects the server'], 'All devices share the backbone.')],
    quiz: [
      mcq('lq-nt-1', T2, 1, 'Which device makes a physical star a logical star rather than a logical bus?', ['A switch', 'A hub', 'A terminator', 'A repeater'], 'A switch forwards frames only to the addressed device.'),
      mcq('lq-nt-2', T2, 2, 'Why does performance on a bus network fall as more devices are added?', ['More collisions on the shared cable', 'The switch slows down', 'Cables get longer for each device', 'Terminators fail'], 'All devices share one channel.'),
      mcq('lq-nt-3', T2, 1, 'Which is an advantage of peer-to-peer networking?', ['No dedicated server needed, so cheaper', 'Centralised backups', 'Stronger security', 'Central user accounts'], 'Peers share resources directly.'),
      short('lq-nt-4', T2, 2, 'Explain what is meant by the logical topology of a network.', ['How data actually flows between devices', 'which may differ from the physical cabling'], 'e.g. physical star, logical bus.', 2)
    ]
  },

  {
    id: 'l-cs-wireless', topicId: T3, subject: 'cs', title: 'Wireless networking: Wi-Fi, CSMA/CA and security', minutes: 60, mode: 'learn',
    intro: 'Wireless networks replace cables with radio, which brings two new problems: devices cannot detect collisions while transmitting, and anyone in range can listen in. This lesson covers the components of a Wi-Fi network, how CSMA/CA (with and without RTS/CTS) avoids collisions, the SSID, and the methods used to secure a wireless network.',
    blocks: [
      spec(
        'Explain the purpose of Wi-Fi: a wireless local area network based on international standards (4.9.2.3)',
        'Be familiar with the components required for wireless networking: a wireless network adapter and a wireless access point (4.9.2.3)',
        'Be familiar with how wireless networks are secured: strong encryption (WPA, WPA2), SSID broadcast disabled, MAC address allow list (4.9.2.3)',
        'Explain the wireless protocol Carrier Sense Multiple Access with Collision Avoidance (CSMA/CA), with and without Request to Send / Clear to Send (RTS/CTS) (4.9.2.3)',
        'Be familiar with the purpose of the Service Set Identifier (SSID) (4.9.2.3)'
      ),
      keyterms([
        ['Wi-Fi', 'A wireless LAN based on the international IEEE 802.11 standards, so devices from any manufacturer can connect.'],
        ['Wireless network adapter', 'Hardware in a device that sends and receives radio signals to join a wireless network.'],
        ['Wireless access point (WAP)', 'A device that connects wireless devices to a wired network, acting as the hub of the wireless network.'],
        ['SSID', 'Service Set Identifier: the name of a wireless network, sent in beacon frames so devices can find and join it.'],
        ['CSMA/CA', 'Carrier Sense Multiple Access with Collision Avoidance: listen before transmitting, wait random times, and use acknowledgements.'],
        ['RTS/CTS', 'Request to Send / Clear to Send: a handshake that reserves the channel before sending data.'],
        ['WPA2', 'Wi-Fi Protected Access 2: strong encryption of wireless traffic.'],
        ['MAC address allow list', 'A list of device MAC addresses permitted to connect to the WAP.']
      ]),
      prior(['What is a protocol?', 'An agreed set of rules for communication'], ['What is a MAC address?', 'A unique identifier given to a network interface card by its manufacturer'], ['Why does a bus network suffer collisions?', 'All devices share one channel, so two can transmit at once']),

      h('Section 1: what you need for Wi-Fi'),
      p('Wi-Fi is a wireless LAN. Because it follows international standards (IEEE 802.11), any certified device can talk to any certified access point. Each device needs a **wireless network adapter**; the network needs a **wireless access point** (WAP), which is usually connected by cable to the rest of the network or the internet (in homes, it is built into the router). The WAP regularly broadcasts beacon frames containing the network\'s **SSID**, so devices can list available networks.'),
      h('Section 2: CSMA/CA, avoiding collisions'),
      p('On a cable, a device can listen while it transmits and detect a collision. With radio it cannot: its own transmission drowns out anything else nearby. So wireless networks try to **avoid** collisions instead, and rely on acknowledgements to discover when one has happened.'),
      diagram(csmaFlow, 'CSMA/CA. A node listens until the channel is idle, transmits, and waits for an acknowledgement. No ACK means a collision probably happened, so it waits a random time and tries again.'),
      table(['Step', 'What happens', 'Why'], [
        ['Carrier sense', 'The node listens to check whether anyone else is transmitting', 'Avoid starting while someone else is using the channel'],
        ['Back off if busy', 'If busy, wait a random period, then listen again', 'Random waits make it unlikely two waiting nodes start at the same moment'],
        ['Transmit', 'When idle, send the frame', ''],
        ['Acknowledge', 'The receiver sends an ACK if the frame arrived intact', 'The sender cannot hear collisions, so the ACK is its only confirmation'],
        ['Retry', 'No ACK: wait a random time and resend', 'Recover from collisions']
      ]),
      p('**The hidden node problem and RTS/CTS.** Two devices can both be in range of the WAP but out of range of each other. Each listens, hears nothing, and transmits, and their frames collide at the WAP. With RTS/CTS, a node first sends a short **Request to Send**. The WAP replies with **Clear to Send**, which every device in range of the WAP hears, including the hidden one. All other nodes then stay quiet for the time stated in the CTS, so the data frame can be sent without collision.'),
      diagram(hiddenNode, 'A and C are both in range of the WAP but not of each other: hidden nodes. The CTS from the WAP reaches both, so only one transmits.'),
      tip('RTS/CTS adds overhead (two extra short frames), so it is often used only for large frames, where a collision would waste the most time.'),
      tryIt(mcq('lnw-1', T3, 2, 'Why do wireless networks use collision avoidance rather than collision detection?', ['A transmitting device cannot listen for other signals at the same time', 'Wireless signals never collide', 'Collision detection needs a switch', 'It is cheaper'], 'Its own transmission drowns out others, so it cannot detect collisions while sending.')),

      h('Section 3: securing a wireless network'),
      p('Radio signals pass through walls, so anyone nearby can try to read the traffic or join the network. Three measures are on the spec:'),
      table(['Measure', 'How it works', 'Limitation'], [
        ['Strong encryption (WPA2/WPA3)', 'All data between devices and the WAP is encrypted; a key (derived from the password) is needed to join and read traffic', 'Weak passwords can still be guessed'],
        ['Disable SSID broadcast', 'The WAP stops advertising its name, so casual users do not see the network', 'The SSID still appears in traffic from connected devices, so a determined attacker can find it'],
        ['MAC address allow list', 'The WAP only accepts devices whose MAC addresses are on the list', 'MAC addresses can be spoofed (copied) by an attacker who sniffs one']
      ]),
      watch('For "how can a wireless network be made more secure", name the method and explain how it stops an attacker. Encryption is the most important: the other two only make the network harder to find or join.'),
      exercise('Exercise · Wireless networking', [
        q('State the purpose of a wireless access point and a wireless network adapter.', ['WAP: connects wireless devices to a (wired) network / acts as the central point', 'Adapter: lets a device send and receive data over radio']),
        q('Describe the CSMA/CA protocol without RTS/CTS.', 'Listen until the channel is idle (if busy, wait a random time); transmit; wait for an acknowledgement; if none, wait a random time and retransmit'),
        q('Explain the purpose of RTS/CTS.', 'To solve the hidden node problem: the WAP\'s CTS is heard by all nodes in its range, which then do not transmit, so the data frame does not collide'),
        q('Explain why a random back-off time is used rather than a fixed one.', 'With a fixed time, two waiting devices would retry at the same moment and collide again; random times make this unlikely', undefined, 'P'),
        q('A café wants to secure its Wi-Fi. Evaluate the three security measures on the spec for this situation.', 'Encryption (WPA2) with a password given to customers is essential; disabling SSID would stop customers finding it; a MAC allow list is impractical for changing customers', undefined, 'E')
      ]),
      exam('A school uses a wireless network.\n(a) Explain why CSMA/CA is used rather than collision detection. [1]\n(b) Describe how CSMA/CA with RTS/CTS works. [4]\n(c) Describe two methods the school could use to make the wireless network more secure. [4]', 9,
        ['(a) A device cannot detect collisions while transmitting, as its own signal is too strong / cannot listen and transmit at the same time (1)', '(b) Device listens to check the channel is idle (1)', '(b) If busy, waits a random time before trying again (1)', '(b) Sends RTS to the WAP; WAP replies with CTS / other devices wait (1)', '(b) Device transmits data; receiver sends ACK; if no ACK, retransmits after random wait (1)', '(c) Encryption such as WPA2 so intercepted data cannot be read (2)', '(c) MAC address allow list so only known devices can connect / disable SSID broadcast so the network is not advertised (2)']),
      link('Ethernet (wired) networks used CSMA/CD: collision detection. That is not on the AQA spec, but it explains why wireless needed a different approach.')
    ],
    summary: ['Wi-Fi: a wireless LAN using international standards; needs a wireless adapter and a WAP', 'SSID: the network name, broadcast in beacons', 'CSMA/CA: listen, random back-off if busy, transmit, wait for ACK, retry if none', 'RTS/CTS: reserves the channel; solves hidden nodes', 'Security: WPA2 encryption (most important), disable SSID broadcast, MAC allow list'],
    checks: [mcq('lc-nw-1', T3, 1, 'The SSID is…', ['the name that identifies a wireless network', 'a type of encryption', 'a MAC address', 'the WAP\'s IP address'], 'Service Set Identifier.')],
    quiz: [
      mcq('lq-nw-1', T3, 2, 'In CSMA/CA, how does a sender know its frame arrived?', ['It receives an acknowledgement', 'It detects no collision while sending', 'The SSID changes', 'The WAP sends an RTS'], 'Collisions cannot be heard, so ACKs are used.'),
      mcq('lq-nw-2', T3, 2, 'RTS/CTS mainly solves…', ['the hidden node problem', 'weak encryption', 'skew', 'IP address shortages'], 'The CTS is heard by every node in the WAP\'s range.'),
      mcq('lq-nw-3', T3, 1, 'Which wireless security measure can be beaten by spoofing?', ['MAC address allow list', 'WPA2 encryption', 'Using a long password', 'Using HTTPS'], 'MAC addresses can be copied.'),
      short('lq-nw-4', T3, 2, 'Explain why disabling SSID broadcast gives only limited security.', ['It hides the network name from casual users', 'but the SSID is still sent by connected devices, so it can be discovered by sniffing'], 'Encryption is the real protection.', 2)
    ]
  },

  {
    id: 'l-cs-internet', topicId: T4, subject: 'cs', title: 'The Internet and how it works: packets, routers, URLs and DNS', minutes: 75, mode: 'learn',
    intro: 'What actually happens when you load a web page? This lesson covers the structure of the Internet, packet switching and what is inside a packet, routers and gateways, URLs and fully qualified domain names, the domain name system, and the Internet registries that hand out addresses.',
    blocks: [
      spec(
        'Understand the structure of the Internet and the role of packet switching and routers (4.9.3.1)',
        'Know the main components of a packet (4.9.3.1)',
        'Define: router, gateway (4.9.3.1)',
        'Consider where and why they are used; explain how routing is achieved across the Internet (4.9.3.1)',
        'Describe the term uniform resource locator (URL) in the context of internetworking; explain the terms fully qualified domain name (FQDN), domain name and IP address (4.9.3.1)',
        'Describe how domain names are organised; understand the purpose and function of the domain name system (DNS) and its reliance on the domain name server system (4.9.3.1)',
        'Explain the service provided by Internet registries and why they are needed (4.9.3.1)'
      ),
      keyterms([
        ['Internet', 'A global network of interconnected networks, all using the TCP/IP protocols.'],
        ['Packet switching', 'Data is split into packets that are routed independently across the network and reassembled at the destination.'],
        ['Router', 'A device that forwards packets between networks, choosing the next hop using a routing table.'],
        ['Gateway', 'A device that connects networks using different protocols, translating between them.'],
        ['URL', 'Uniform Resource Locator: the full address of a resource, e.g. https://www.bbc.co.uk/news/index.html.'],
        ['Domain name', 'A human-readable name for a network or organisation on the Internet, e.g. bbc.co.uk.'],
        ['FQDN', 'Fully qualified domain name: the complete name including the host, e.g. www.bbc.co.uk.'],
        ['DNS', 'The domain name system: a distributed, hierarchical system of servers that translates domain names into IP addresses.'],
        ['Internet registry', 'An organisation that allocates IP addresses and domain names, ensuring each is unique.'],
        ['TTL / hop limit', 'A field in the packet header decremented at each router; when it reaches 0 the packet is discarded.']
      ]),
      prior(['What is the difference between a LAN and a WAN?', 'A LAN covers a small area (one site); a WAN covers a large geographical area, often using third-party links'], ['What does a checksum do?', 'Detects errors by comparing a value calculated from the data before and after transmission'], ['What is an IP address?', 'A number identifying a device on a network so packets can be delivered to it']),

      h('Section 1: packet switching'),
      p('Sending a file as one long stream along one fixed path (circuit switching, like an old phone call) would tie up that whole path and fail completely if one link broke. Instead, the Internet splits data into small **packets**. Each packet is sent separately and may take a different route; at the destination they are put back in order.'),
      diagram(packetLayout, 'A packet has a header (addressing and control information), a payload (the data) and a trailer (error checking).'),
      table(['Packet part', 'Contains', 'Purpose'], [
        ['Header: source IP', 'The sender\'s IP address', 'So the receiver can reply / request a resend'],
        ['Header: destination IP', 'The receiver\'s IP address', 'So routers know where to send it'],
        ['Header: sequence number', 'The packet\'s position in the message', 'So packets can be reassembled in the right order'],
        ['Header: TTL / hop limit', 'Maximum number of hops', 'Stops lost packets circulating forever'],
        ['Header: protocol', 'Which protocol the payload uses (e.g. TCP)', 'So the receiver passes it to the right handler'],
        ['Payload', 'The actual data', ''],
        ['Trailer: checksum', 'A value calculated from the packet contents', 'Detects corruption; damaged packets are discarded and resent']
      ]),
      diagram(packetRoute, 'Three packets from the same message take different routes. Each router forwards each packet independently towards the destination, which reorders them using the sequence numbers.'),
      table(['Advantages of packet switching', ''], [
        ['Efficient use of links', 'Many users share the same links, as packets from different messages are interleaved'],
        ['Resilient', 'If a link or router fails, packets are routed around it'],
        ['Only lost packets resent', 'A corrupted packet is resent on its own, not the whole file'],
        ['Copes with congestion', 'Routers can send packets along less busy routes']
      ]),

      h('Section 2: routers, gateways and routing'),
      p('A **router** connects networks and forwards packets between them. Each router has a **routing table** listing, for groups of destination addresses, which neighbouring router (next hop) to send packets to. When a packet arrives, the router reads its destination IP address, looks up the best next hop, decrements the TTL, and forwards it. Routers share information with each other so their tables adapt when links fail or become congested. No router knows the whole route: each just makes the best next step.'),
      p('A **gateway** is needed when the two networks use **different protocols**. It translates packets from one protocol to the other: for example, stripping the header and rebuilding it in the format the other network uses. (In home networks the router is often called the "default gateway" because it is the way out of the local network to the Internet.)'),
      watch('The difference: a router connects networks using the same protocols; a gateway connects networks using different protocols and translates between them.'),
      tryIt(mcq('lni-1', T4, 2, 'What is the purpose of the sequence number in a packet header?', ['To allow the packets to be put back in the correct order', 'To identify the sender', 'To detect errors', 'To limit how many routers it passes through'], 'Packets may arrive out of order because they take different routes.')),

      h('Section 3: URLs, domain names and IP addresses'),
      p('Computers route packets using **IP addresses** (numbers). People prefer names. A **URL** gives the full location of a resource:'),
      table(['Part of https://www.bbc.co.uk/news/index.html', 'Name', 'Meaning'], [
        ['https', 'Protocol (scheme)', 'How to fetch it: HTTP over TLS'],
        ['www.bbc.co.uk', 'Fully qualified domain name', 'The host (www) plus the domain name'],
        ['bbc.co.uk', 'Domain name', 'The organisation\'s registered name'],
        ['/news/index.html', 'Path', 'The location of the file on the server']
      ]),
      p('Domain names are organised as a **hierarchy**, read from right to left: the root (an invisible dot at the end), then top-level domains (.uk, .com, .org), then second-level domains (.co.uk, .ac.uk), then the organisation (bbc), then hosts within it (www, mail). An FQDN specifies a host exactly, all the way to the top.'),
      h('Section 4: the domain name system (DNS)'),
      p('DNS translates a domain name into an IP address. No single server could hold every name and handle every request, so DNS is **distributed** across many domain name servers arranged in the same hierarchy as the names.'),
      diagram(dnsLookup, 'Resolving www.bbc.co.uk. The resolver asks down the hierarchy (root, then the .uk server, then the BBC\'s own server) and returns the IP address, which the browser then connects to.'),
      table(['Step', 'What happens'], [
        ['1', 'The browser checks its own cache; if not there, it asks a DNS resolver (usually run by the ISP)'],
        ['2', 'If the resolver has not cached it, it asks a root server, which refers it to the server for the top-level domain (.uk)'],
        ['3', 'The TLD server refers it to the authoritative server for bbc.co.uk'],
        ['4', 'The authoritative server returns the IP address for www.bbc.co.uk'],
        ['5', 'The resolver passes the IP address back to the browser and caches it for later requests'],
        ['6', 'The browser opens a connection to that IP address']
      ]),
      tip('Caching at every level means most lookups never go beyond the resolver, which keeps DNS fast and stops the root servers being overwhelmed.'),
      h('Section 5: Internet registries'),
      p('Every public IP address and domain name must be **unique**, or packets and lookups would go to the wrong place. **Internet registries** manage this. IANA allocates large blocks of IP addresses to five **Regional Internet Registries** (e.g. RIPE NCC for Europe), which allocate them to ISPs and organisations. Domain names are registered through registrars accredited for each top-level domain. Registries also keep records of who holds each address or domain.'),
      exercise('Exercise · The Internet', [
        q('State three items found in a packet header and the purpose of each.', ['Source IP: so replies/resends can be requested', 'Destination IP: so routers can forward it', 'Sequence number: reassembly in order; TTL: stops it circulating forever']),
        q('Define a router and a gateway.', ['Router: forwards packets between networks using routing tables', 'Gateway: connects networks with different protocols, translating between them']),
        q('Explain how a packet is routed across the Internet.', 'At each router the destination IP is read, the routing table gives the best next hop, TTL is decremented, the packet is forwarded; repeated until it reaches the destination network'),
        q('For the URL http://www.ocr.org.uk/qualifications/index.aspx, identify the protocol, the FQDN, the domain name and the path.', ['http', 'www.ocr.org.uk', 'ocr.org.uk', '/qualifications/index.aspx']),
        q('Explain why DNS is a distributed system rather than one central server.', 'One server could not store every name or handle the number of requests, and would be a single point of failure; distributing it shares the load and adds resilience', undefined, 'P'),
        q('Explain why the TTL field is needed and what happens when it reaches 0.', 'Routing errors could make packets loop forever, wasting bandwidth; each router decrements TTL and the packet is discarded at 0 (the sender may be notified)', undefined, 'P'),
        q('Explain why Internet registries are needed.', 'To ensure IP addresses and domain names are allocated uniquely, so packets reach the right device, and to keep records of ownership', undefined, 'E')
      ]),
      exam('A user enters the URL https://www.example.co.uk/shop/index.html into a web browser.\n(a) Identify the fully qualified domain name in this URL. [1]\n(b) Describe how the domain name system is used to find the IP address of the web server. [4]\n(c) The web page is sent to the user using packet switching. Describe how packet switching works. [4]', 9,
        ['(a) www.example.co.uk (1)', '(b) Browser sends the domain name to a DNS server/resolver (1)', '(b) If not found in its cache, the request is passed to another DNS server higher/lower in the hierarchy (1)', '(b) The authoritative server returns the IP address (1)', '(b) The IP address is returned to the browser (and cached) (1)', '(c) Data split into packets, each with a header including destination address and sequence number (1)', '(c) Packets sent independently, possibly by different routes (1)', '(c) Routers use the destination address to forward each packet to the next hop (1)', '(c) At the destination packets are reordered using sequence numbers / missing or corrupt packets are re-requested (1)']),
      link('PMT\'s Advanced notes for 9.3 The Internet go through these in the same order: open them from the Notes tab on this topic.')
    ],
    summary: ['Packet switching: split into packets, routed independently, reassembled using sequence numbers', 'Header: source and destination IP, sequence number, TTL, protocol. Trailer: checksum', 'Router: forwards packets using routing tables (next hop). Gateway: joins networks with different protocols', 'URL = protocol + FQDN + path; FQDN = host + domain name', 'DNS: distributed, hierarchical servers turn names into IP addresses; results are cached', 'Internet registries ensure IP addresses and domain names are unique'],
    checks: [mcq('lc-ni-1', T4, 1, 'Which device connects two networks that use different protocols?', ['Gateway', 'Router', 'Switch', 'WAP'], 'A gateway translates between protocols.')],
    quiz: [
      mcq('lq-ni-1', T4, 1, 'In www.bbc.co.uk, the domain name is…', ['bbc.co.uk', 'www', '.uk', 'www.bbc.co.uk'], 'The FQDN adds the host www.'),
      mcq('lq-ni-2', T4, 2, 'What happens to a packet when its TTL reaches 0?', ['It is discarded', 'It is sent back to the source', 'It is reassembled', 'It is forwarded to DNS'], 'Prevents infinite loops.'),
      mcq('lq-ni-3', T4, 2, 'Why might packets from one message arrive out of order?', ['They can take different routes', 'Routers sort them by size', 'The checksum changes their order', 'DNS reorders them'], 'Independent routing.'),
      short('lq-ni-4', T4, 2, 'Give two advantages of packet switching over sending data along a single dedicated path.', ['Links are shared, making efficient use of the network', 'Packets can be routed around failures/congestion; only lost packets need resending'], 'Any two.', 2)
    ]
  }
]
