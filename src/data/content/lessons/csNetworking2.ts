import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { dhcpPic, encryptionPic, firewallPic, natPic, restPic, signaturePic, subnetGrid, tcpStack } from './csNetDiagrams'

// AQA 7517 section 4.9 Fundamentals of communication and networking, part 2 (4.9.3.2–4.9.4.11).
// Same format as part 1: spec, key terms, recall, taught sections with the "why", worked examples, exercises, exam question, quiz.

const T5 = 'cs-networks-5', T6 = 'cs-networks-6', T7 = 'cs-networks-7', T8 = 'cs-networks-8'

export const csNetworkLessons2: Lesson[] = [
  {
    id: 'l-cs-netsecurity', topicId: T5, subject: 'cs', title: 'Internet security: firewalls, encryption, signatures, certificates and malware', minutes: 80, mode: 'learn',
    intro: 'Anything connected to the Internet can be reached by anyone else on it. This lesson covers the defences AQA names: firewalls (packet filtering, proxy servers, stateful inspection), symmetric and asymmetric encryption and how keys are exchanged, digital signatures and digital certificates, and the three kinds of malware (worms, viruses, Trojans) with how each is stopped.',
    blocks: [
      spec(
        'Understand how a firewall works (packet filtering, proxy server, stateful inspection) (4.9.3.2)',
        'Explain symmetric and asymmetric (private/public key) encryption and key exchange (4.9.3.2)',
        'Explain how digital certificates and digital signatures are obtained and used (4.9.3.2)',
        'Discuss worms, Trojans and viruses, and the vulnerabilities that they exploit (4.9.3.2)',
        'Discuss how improved code quality, monitoring and protection can be used to address worms, Trojans and viruses (4.9.3.2)'
      ),
      keyterms([
        ['Firewall', 'Hardware or software that sits between a network and the outside, inspecting traffic and blocking anything that breaks its rules.'],
        ['Packet filtering', 'Accepting or rejecting individual packets based on their source/destination IP address, port and protocol.'],
        ['Proxy server', 'A server that makes requests on behalf of clients, so outside hosts only ever see the proxy, never the internal machine.'],
        ['Stateful inspection', 'A firewall that tracks open connections and checks that each packet belongs to a legitimate, established conversation.'],
        ['Symmetric encryption', 'The same secret key is used to encrypt and decrypt.'],
        ['Asymmetric encryption', 'A mathematically linked key pair: what one key encrypts, only the other can decrypt. The public key is shared; the private key is kept secret.'],
        ['Digital signature', 'A hash of the message encrypted with the sender\'s private key. Proves who sent it and that it was not altered.'],
        ['Digital certificate', 'An electronic document, issued and signed by a Certificate Authority, that binds a public key to its owner\'s identity.'],
        ['Virus', 'Malware that attaches itself to a host file or program and spreads when that file is run or copied.'],
        ['Worm', 'Self-replicating malware that spreads across networks by itself, without needing a host file or user action.'],
        ['Trojan', 'Malware disguised as legitimate, useful software; it does not replicate but tricks the user into installing it.']
      ]),
      prior(['What is a port number?', 'A number that identifies which application/service on a host a packet is for, e.g. 443 for HTTPS'], ['What is a hash function?', 'A function that turns any input into a fixed-size value; a tiny change to the input gives a completely different output'], ['What does a packet header contain?', 'Source and destination IP addresses, sequence number, TTL, protocol']),

      h('Section 1: firewalls'),
      p('A **firewall** sits at the boundary between a trusted network (the LAN) and an untrusted one (the Internet). Every packet crossing that boundary passes through it, so it is the natural place to enforce rules. It can be a dedicated hardware device, software on a router, or software on an individual computer. AQA names three techniques.'),
      diagram(firewallPic, 'A packet-filtering firewall. Each arriving packet is checked against the rules from the top; the first rule that matches decides. HTTPS traffic to port 443 is allowed; Telnet (port 23) and anything from a blacklisted IP address is dropped.'),
      h('1a. Packet filtering'),
      p('The firewall reads each packet\'s **header**: source IP, destination IP, port number and protocol. It compares these against a list of rules set by the network administrator. Packets that match an "allow" rule pass; others are **dropped** (silently discarded) or **rejected** (discarded with an error sent back). Rules can block by **IP address** (a known attacker), by **port** (a service you do not offer, such as Telnet on port 23, or FTP on 21) or by **protocol**.'),
      p('**Why does blocking a port work?** Every service listens on a port. If nothing on your network should accept incoming SSH connections, blocking port 22 means an attacker cannot even reach that service to try a password. Closing every port you do not need shrinks the "attack surface".'),
      watch('Packet filtering is **static**: it judges each packet on its own, with no memory of earlier packets. That is its weakness. An attacker can forge a packet whose header looks like a reply to a request that was never made, and a simple filter will let it through.'),
      h('1b. Stateful inspection'),
      p('A stateful firewall **remembers the connections in progress** in a state table: which internal host started a conversation, with which external host, on which ports. An incoming packet is only allowed if it belongs to a conversation that an internal machine started (or to a service the rules explicitly allow). It can also look inside the payload to check the packet is consistent with that conversation. So a forged "reply" to a request nobody sent is dropped, because there is no matching entry in the state table.'),
      h('1c. Proxy servers'),
      p('A **proxy server** sits between clients and the Internet and makes requests **on their behalf**. A client asks the proxy for a web page; the proxy fetches it using its own IP address, checks it, and passes it back. The outside server only ever sees the proxy.'),
      table(['What a proxy gives you', 'Why'], [
        ['Anonymity / hides internal structure', 'External hosts see only the proxy\'s IP address, never the internal machines\', so attackers cannot target them directly'],
        ['Filtering', 'The proxy can block requests to banned sites and inspect content coming back (e.g. for malware)'],
        ['Caching', 'Frequently requested pages are stored on the proxy, so later requests are faster and use less bandwidth'],
        ['Logging', 'All requests pass through one place, so usage can be monitored']
      ]),
      tryIt(mcq('lnsec-1', T5, 2, 'Why can a stateful inspection firewall block packets that a simple packet filter would let through?', ['It checks whether each packet belongs to an established connection', 'It blocks every incoming packet', 'It encrypts all packets', 'It uses a faster processor'], 'A packet filter judges each packet in isolation; stateful inspection tracks connections.')),

      h('Section 2: symmetric and asymmetric encryption'),
      p('**Encryption** turns plaintext into ciphertext using an algorithm and a **key**, so that anyone who intercepts the data cannot read it. Encryption does not stop interception (packets cross routers you do not control); it makes intercepted data useless.'),
      diagram(encryptionPic, 'Symmetric encryption uses one shared key, which has to reach the receiver somehow. Asymmetric encryption uses the receiver\'s public key to encrypt and their private key to decrypt, so the secret key never travels.'),
      h('2a. Symmetric encryption'),
      p('Sender and receiver use the **same key**. It is fast, so it is good for large amounts of data. The problem is **key distribution**: the key has to be shared before secure communication starts. If it is sent over the network, it might be intercepted, and then every message can be read.'),
      h('2b. Asymmetric (public key) encryption'),
      p('Each person has a **key pair** generated together. The **public key** is published for anyone; the **private key** is never shared. The pair is linked so that **data encrypted with one key can only be decrypted with the other**. Working out the private key from the public key is computationally infeasible.'),
      ex('Alice sends Bob a confidential message', 'Alice wants to send Bob a message that nobody else can read. Which keys are used, and why does this avoid the key-distribution problem?', [
        'Alice obtains **Bob\'s public key** (it is public, so this is safe).',
        'She encrypts the message with Bob\'s public key.',
        'Only Bob\'s **private key** can decrypt it. Even Alice cannot decrypt it now, and neither can anyone who intercepted it.',
        'Bob decrypts it with his private key.',
        'Why this solves the key problem: the only key that travelled was a public one, which is useless for decrypting.'
      ], 'Encrypt with Bob\'s public key; only Bob\'s private key decrypts it'),
      mistake('Encrypting with the **receiver\'s public key** gives confidentiality. Encrypting with the **sender\'s private key** does not hide anything (anyone with the sender\'s public key can decrypt it): it proves who sent it. That is the basis of digital signatures. Exam answers lose marks for mixing these up.'),
      h('2c. Key exchange: using both'),
      p('Asymmetric encryption is much **slower** than symmetric. So real systems (e.g. HTTPS/TLS) use both. Asymmetric encryption is used once at the start to send a randomly generated **symmetric session key** securely (encrypted with the receiver\'s public key). From then on, both sides use that fast symmetric key for the rest of the session. This is **key exchange**: you get the security of asymmetric for the key and the speed of symmetric for the data.'),
      table(['', 'Symmetric', 'Asymmetric'], [
        ['Keys', 'One shared secret key', 'Public/private key pair'],
        ['Speed', 'Fast', 'Slow (heavy maths)'],
        ['Key distribution', 'Problem: key must be shared securely first', 'No problem: only the public key is shared'],
        ['Typical use', 'Bulk data in a session', 'Exchanging the session key; digital signatures']
      ]),

      h('Section 3: digital signatures'),
      p('Encryption hides a message. A **digital signature** answers different questions: **who sent this** (authentication) and **has it been changed** (integrity)? It also means the sender cannot later deny sending it (non-repudiation).'),
      diagram(signaturePic, 'Signing and verifying. The sender hashes the message and encrypts the digest with their own private key. The receiver decrypts the signature with the sender\'s public key and compares it with their own hash of the message.'),
      ex('How a signature is created and checked', 'How does a sender sign a message, and how does the receiver check it?', [
        '**Sender:** put the message through a **hash function** to get a short, fixed-size **digest**.',
        'Encrypt the digest with the **sender\'s private key**. This encrypted digest is the **signature**. Send message + signature.',
        '**Receiver:** decrypt the signature with the **sender\'s public key** to recover the original digest (digest B).',
        'Hash the received message with the same hash function to get digest A.',
        'If A = B, the message has not been altered (a single changed bit would change the hash) **and** it must have come from the sender, because only their private key could produce a signature their public key decrypts correctly.',
        'Why hash first: the digest is small, so the slow asymmetric encryption is quick, and the signature is tied to the exact content.'
      ], 'Signature = digest encrypted with the sender\'s private key; verify by decrypting with their public key and comparing with a fresh hash'),
      watch('A signature alone does not make the message secret: the message is sent as normal. To be confidential **and** signed, the signed message is then encrypted with the receiver\'s public key.'),

      h('Section 4: digital certificates'),
      p('There is a gap in everything so far: how do you know a public key really belongs to Bob, and not to an attacker pretending to be Bob? (If you encrypt with the attacker\'s key, the attacker reads everything: a "man-in-the-middle" attack.) A **digital certificate** closes the gap.'),
      table(['A certificate contains', ''], [
        ['The owner\'s identity', 'e.g. the domain name www.mybank.co.uk and organisation'],
        ['The owner\'s public key', 'The key being vouched for'],
        ['Serial number and expiry date', 'Certificates expire and can be revoked'],
        ['The issuer', 'Which Certificate Authority (CA) issued it'],
        ['The CA\'s digital signature', 'Proves the CA issued it and nothing has been changed']
      ]),
      ex('How a certificate is obtained and used', 'How does a website get a digital certificate, and how does a browser use it?', [
        '**Obtaining:** the organisation generates a key pair and sends its public key and proof of identity to a trusted **Certificate Authority**.',
        'The CA checks the identity, creates the certificate and **signs it with the CA\'s private key**.',
        '**Using:** when your browser connects to the site, the site sends its certificate.',
        'The browser already has the public keys of trusted CAs built in. It uses the CA\'s public key to verify the CA\'s signature on the certificate, and checks the domain name and expiry date.',
        'If valid, the browser trusts that the public key inside really belongs to that site, and uses it for key exchange.'
      ], 'A CA verifies the owner and signs the certificate; the browser checks the CA\'s signature with the CA\'s public key'),

      h('Section 5: malware'),
      table(['', 'Virus', 'Worm', 'Trojan'], [
        ['Needs a host file?', 'Yes: attaches to a program or document', 'No: standalone', 'Is itself the "host": disguised as useful software'],
        ['Self-replicates?', 'Yes, when the host is run', 'Yes, by itself across networks', 'No'],
        ['Needs user action?', 'Yes: running/opening the infected file', 'No', 'Yes: user installs it believing it is genuine'],
        ['Typical vulnerability exploited', 'Users running files from untrusted sources', 'Unpatched security holes in network services (e.g. buffer overflow)', 'Social engineering: users trusting downloads/attachments']
      ]),
      p('**Why worms spread so fast:** a worm scans for other machines with the same unpatched vulnerability and copies itself to them automatically, with no human in the loop. Each infected machine then does the same, so the number of infections can grow exponentially. Worms also consume bandwidth as they spread.'),
      p('**What vulnerabilities are exploited?** Software bugs such as **buffer overflows** (input longer than the space allocated overwrites adjacent memory, possibly with the attacker\'s code), unvalidated input, default passwords, unpatched operating systems, and users who can be tricked.'),
      h('Defences: code quality, monitoring, protection'),
      table(['Approach', 'What it involves', 'Which threats'], [
        ['Improved code quality', 'Validate all input and check bounds (prevents buffer overflow), code reviews, testing, using safer languages/libraries, releasing patches quickly', 'Worms especially, as they exploit coding flaws; reduces holes viruses use'],
        ['Monitoring', 'Watching network traffic and system logs for unusual activity, e.g. sudden traffic spikes or unexpected outgoing connections; intrusion detection', 'Worms (spreading traffic), Trojans (calling home)'],
        ['Protection', 'Antivirus software (signature and behaviour detection), firewalls, keeping systems patched and updated, least-privilege user accounts, user education about attachments and downloads', 'All three; education especially for Trojans']
      ]),
      exercise('Exercise · Internet security', [
        q('Describe how packet filtering works.', ['The firewall inspects each packet\'s header: source/destination IP, port, protocol', 'Compares against rules set by the administrator', 'Packets that break the rules are dropped/rejected']),
        q('Explain the difference between packet filtering and stateful inspection.', 'Packet filtering judges each packet on its header alone; stateful inspection also tracks connections in a state table (and can look at the payload), only allowing packets belonging to a legitimate established conversation'),
        q('Give two benefits of using a proxy server.', ['Hides internal IP addresses (anonymity)', 'Can filter/block content; caching speeds up repeat requests; logging']),
        q('Alice wants to send Bob a message only he can read. Which key does she use to encrypt it, and why?', 'Bob\'s public key: only Bob\'s private key can decrypt it, and only Bob has that'),
        q('Explain why symmetric encryption has a key distribution problem and how key exchange overcomes it.', 'Both parties need the same secret key, which must be sent somehow and could be intercepted. Key exchange: a symmetric session key is encrypted with the receiver\'s public key and sent; only the receiver can decrypt it; then the fast symmetric key is used', undefined, 'P'),
        q('Explain how a receiver uses a digital signature to check a message is authentic and unaltered.', 'Decrypt the signature with the sender\'s public key to get the digest; hash the received message with the same function; compare: if equal, it came from the sender and is unaltered', undefined, 'P'),
        q('Why does a browser need a digital certificate as well as a public key?', 'To be sure the public key belongs to the claimed site, not an impostor; the certificate is signed by a trusted CA whose public key the browser already has', undefined, 'P'),
        q('Distinguish between a worm and a virus, and suggest one defence that is particularly effective against worms.', 'A virus needs a host file and user action to spread; a worm self-replicates across networks on its own. Defence: patching/improving code quality to remove the vulnerabilities worms exploit, or monitoring traffic', undefined, 'E')
      ]),
      exam('A bank uses HTTPS for its online banking website.\n(a) Explain why the bank\'s web server sends a digital certificate to the customer\'s browser. [3]\n(b) Explain why asymmetric encryption is used to start the session but symmetric encryption is used for the rest of it. [4]\n(c) Explain why a worm is able to spread more rapidly than a virus. [2]', 9,
        ['(a) To prove the public key belongs to the bank / authenticate the bank (1)', '(a) The certificate is issued and signed by a trusted Certificate Authority (1)', '(a) The browser verifies the CA\'s signature using the CA\'s public key (and checks domain/expiry) (1)', '(b) Symmetric keys must be shared, and sending one in plaintext risks interception (1)', '(b) A symmetric session key is encrypted with the bank\'s public key, so only the bank\'s private key can decrypt it (1)', '(b) Asymmetric encryption is slow / computationally expensive (1)', '(b) Symmetric encryption is faster so is used for the bulk of the data (1)', '(c) A worm self-replicates / does not need a host file (1)', '(c) It spreads across the network without user action, exploiting vulnerabilities automatically (1)'],
        'In (b), name whose key is used: "encrypted with the server\'s public key" earns the mark; "encrypted with the public key" often does not.'),
      stretch('Stretch: why can\'t the private key be worked out?', [
        p('In RSA, the public key includes a number n that is the product of two huge primes p and q. Encrypting is quick, but decrypting needs a number calculated from p and q. Multiplying p and q is fast; **factorising** n back into p and q is, as far as anyone knows, infeasibly slow for numbers hundreds of digits long. Security rests on that one-way difficulty. This is also why large quantum computers worry cryptographers: Shor\'s algorithm could factorise efficiently.')
      ]),
      link('PMT\'s Advanced notes for 9.3 Internet security follow the same order: open them from the Notes tab on this topic.')
    ],
    summary: ['Firewall: packet filtering (IP, port, protocol rules), stateful inspection (tracks connections), proxy (requests on behalf of clients: anonymity, filtering, caching)', 'Symmetric: one key, fast, key distribution problem. Asymmetric: public/private pair, slow, no distribution problem', 'Confidentiality: encrypt with the receiver\'s public key. Key exchange: send a symmetric session key that way', 'Signature: hash the message, encrypt digest with sender\'s private key; verify with sender\'s public key and compare hashes', 'Certificate: CA-signed binding of a public key to an identity', 'Virus: needs host + user. Worm: standalone, self-replicates over networks. Trojan: disguised, no replication', 'Defences: code quality (validation, patching), monitoring, protection (antivirus, firewalls, education)'],
    checks: [mcq('lc-nsec-1', T5, 2, 'To create a digital signature, the sender encrypts the message digest with…', ['the sender\'s private key', 'the sender\'s public key', 'the receiver\'s public key', 'the receiver\'s private key'], 'Only the sender has their private key, so it proves origin.')],
    quiz: [
      mcq('lq-nsec-1', T5, 1, 'Which malware does not self-replicate?', ['Trojan', 'Worm', 'Virus', 'All of them self-replicate'], 'A Trojan relies on being installed by the user.'),
      mcq('lq-nsec-2', T5, 2, 'Why is symmetric encryption used for most of an HTTPS session?', ['It is much faster than asymmetric encryption', 'It is more secure than asymmetric', 'It needs no key', 'It provides digital signatures'], 'Asymmetric is only used to exchange the session key.'),
      mcq('lq-nsec-3', T5, 2, 'A firewall rule blocks incoming traffic to port 22. Which service is being blocked?', ['SSH', 'HTTP', 'SMTP', 'POP3'], 'SSH is port 22.'),
      mcq('lq-nsec-4', T5, 2, 'Who signs a digital certificate?', ['A Certificate Authority', 'The browser', 'The website\'s ISP', 'The DNS server'], 'The CA signs it with its private key.'),
      short('lq-nsec-5', T5, 3, 'Explain how a digital signature shows that a message has not been altered.', ['Receiver decrypts the signature with the sender\'s public key to get the original digest', 'Receiver hashes the received message', 'If the two digests match, the message is unaltered (any change would change the hash)'], 'Decrypt, hash, compare.', 3)
    ]
  },

  {
    id: 'l-cs-tcpip', topicId: T6, subject: 'cs', title: 'The TCP/IP stack, sockets, ports and application layer protocols', minutes: 75, mode: 'learn',
    intro: 'Sending a web page needs many separate jobs done: choosing the application format, splitting into segments, addressing and routing, and putting bits on a cable. TCP/IP splits these jobs into four layers. This lesson covers the stack and encapsulation, sockets, MAC addresses, well-known and client ports, and the application protocols FTP, HTTP, HTTPS, POP3, SMTP, SSH and IMAP, with what web, email and FTP servers and clients do.',
    blocks: [
      spec(
        'Describe the role of the four layers of the TCP/IP stack (application, transport, network, link) (4.9.4.1)',
        'Describe the role of sockets in the TCP/IP stack (4.9.4.1)',
        'Be familiar with the role of MAC (Media Access Control) addresses (4.9.4.1)',
        'Explain what the well-known ports and client ports are used for and the differences between them (4.9.4.1)',
        'Be familiar with the role of FTP, HTTP, HTTPS, POP3, SMTP, SSH and IMAP; be familiar with FTP client software, anonymous and non-anonymous access (4.9.4.2)',
        'Be familiar with using SSH for remote management and to make a TCP connection to a remote port to send commands to it using an application level protocol (4.9.4.2)',
        'Be familiar with the role of an email server, a web server and a web browser (4.9.4.2)'
      ),
      keyterms([
        ['Protocol stack', 'A set of protocols arranged in layers, each layer using the services of the one below and providing services to the one above.'],
        ['Encapsulation', 'Each layer adds its own header (and possibly trailer) around the data from the layer above.'],
        ['Port', 'A 16-bit number (0–65535) identifying a specific process/service on a host.'],
        ['Socket', 'The combination of an IP address and a port number, e.g. 151.101.0.81:443: one endpoint of a connection.'],
        ['MAC address', 'A unique 48-bit hardware address burned into a network interface card, used to deliver frames on the local network.'],
        ['Well-known port', 'Ports 0–1023, reserved for standard server services (e.g. 80 HTTP, 443 HTTPS).'],
        ['Client (ephemeral) port', 'A temporary high-numbered port chosen by the client\'s OS for one connection, so replies come back to the right program.']
      ]),
      prior(['What is a protocol?', 'An agreed set of rules for communication, e.g. data format, error checking, timing'], ['What does a router use to forward packets?', 'The destination IP address and its routing table'], ['What is packet switching?', 'Data split into packets that are routed independently and reassembled at the destination']),

      h('Section 1: why layers?'),
      p('Each layer solves **one** problem and only talks to the layers directly above and below it through a defined interface. **Why this matters:** you can change one layer without touching the others. A browser does not care whether the data goes over Wi-Fi or Ethernet; the link layer handles that. A new application protocol can be invented without changing routers. Each layer can be developed and tested separately.'),
      diagram(tcpStack, 'The four layers of TCP/IP. On the way down, each layer wraps what it receives in its own header; at the receiving end each layer strips its header and passes the rest up.'),
      table(['Layer', 'Role', 'Adds / uses'], [
        ['Application', 'Decides the format of the data and which protocol the application uses (HTTP, SMTP…). Interacts with the user\'s software.', 'Application data, e.g. an HTTP request'],
        ['Transport', 'Sets up a connection between the two hosts (TCP), splits data into numbered **segments**, adds source and destination **port numbers**, handles acknowledgements and resends lost segments, and reassembles them in order.', 'TCP header: ports, sequence numbers, checksum'],
        ['Network (Internet)', 'Adds source and destination **IP addresses**; routers at this layer decide the route for each packet.', 'IP header → a packet'],
        ['Link', 'Deals with the physical connection: puts the packet into a **frame** with source and destination **MAC addresses** for the next hop and transmits it as signals on the medium.', 'Frame header (MACs) and trailer']
      ]),
      ex('Following one web request down and up the stack', 'Trace a browser\'s HTTPS request for /index.html through the four layers and across the Internet.', [
        'Application: the browser forms "GET /index.html HTTP/1.1".',
        'Transport: TCP splits it into segments, adds destination port 443 (HTTPS) and a client port such as 52314, plus sequence numbers.',
        'Network: IP adds source IP (your public address) and destination IP (the web server). Now it is a packet.',
        'Link: the packet is placed in a frame addressed to the **MAC address of your router** (the next hop, not the web server) and sent as signals.',
        'At each router: the link layer frame is removed, the IP header is read for routing, and a **new frame** is built with the MAC address of the next hop. The IP addresses stay the same all the way.',
        'At the server: each layer strips its header and passes up; TCP reorders segments and acknowledges them; port 443 tells it which application (the web server software) gets the data.'
      ], 'Each layer adds its header going down; MACs change at each hop, IPs stay the same; port 443 delivers it to the web server software'),
      watch('The IP addresses are **end to end** (unchanged from sender to receiver, ignoring NAT). The MAC addresses are **hop to hop**: they change at every router, because a MAC address only means anything on the local network.'),
      tryIt(mcq('lntcp-1', T6, 2, 'Which TCP/IP layer adds port numbers?', ['Transport', 'Application', 'Network', 'Link'], 'TCP/UDP headers carry the source and destination ports.')),

      h('Section 2: MAC addresses'),
      p('A **MAC address** is 48 bits, written as 12 hexadecimal digits such as 3C:52:82:4A:7F:10. The first 24 bits identify the manufacturer and the rest identify the individual card, so every network interface has a unique one. It is used by the **link layer** to deliver frames between devices on the **same** network (a switch uses MAC addresses to send a frame out of the right port).'),
      table(['', 'MAC address', 'IP address'], [
        ['Size', '48 bits', '32 bits (IPv4) or 128 bits (IPv6)'],
        ['Assigned by', 'Manufacturer (fixed to the hardware)', 'Network (e.g. DHCP); changes when you move networks'],
        ['Scope', 'Local network only: hop to hop', 'Across the Internet: end to end'],
        ['Layer', 'Link', 'Network']
      ]),

      h('Section 3: ports and sockets'),
      p('An IP address gets a packet to the right **computer**. But one computer runs many network programs at once (a browser with several tabs, an email client, a game). The **port number** gets data to the right **program**. The combination of IP address and port is a **socket**, and a connection is identified by a pair of sockets (client socket and server socket).'),
      table(['Well-known port', 'Protocol', 'Used for'], [
        ['20, 21', 'FTP', 'File transfer (21 control/commands, 20 data)'],
        ['22', 'SSH', 'Secure remote login and management'],
        ['25', 'SMTP', 'Sending email (client to server, server to server)'],
        ['80', 'HTTP', 'Web pages'],
        ['110', 'POP3', 'Downloading email from a server'],
        ['143', 'IMAP', 'Accessing email kept on the server'],
        ['443', 'HTTPS', 'Secure web pages (HTTP over TLS)']
      ]),
      p('**Well-known ports (0–1023)** are fixed numbers for **server** services, so every client knows where to connect: a browser always tries port 443 for HTTPS without being told. **Client ports** (also called ephemeral ports, usually from 49152–65535) are picked at random by the client\'s operating system for each new connection, and released when it ends.'),
      ex('Why the client needs its own port', 'Two browser tabs are connected to the same web server at the same time. How does the computer know which reply belongs to which tab?', [
        'You have two browser tabs open to the same site. Both connect to server socket 151.101.0.81:443.',
        'Tab 1 is given client port 52314 and tab 2 client port 52315.',
        'The server replies to 81.2.69.160:52314 or 81.2.69.160:52315, so your OS knows which tab each reply belongs to.',
        'Without separate client ports the two conversations would be indistinguishable.'
      ], 'Each connection has its own client port, so replies are delivered to the right tab'),
      tryIt(short('lntcp-2', T6, 2, 'Explain the difference between a well-known port and a client port.', ['Well-known port: a fixed, standard number (0–1023) for a server service, so clients know where to connect', 'Client port: a temporary port allocated by the client OS for one connection, so replies reach the correct process'], 'Fixed for servers vs temporary for clients.', 2)),

      h('Section 4: application layer protocols'),
      table(['Protocol', 'Purpose', 'Key points'], [
        ['HTTP', 'Transfers web pages and other resources between web server and browser', 'Request/response: GET, POST etc. Plaintext, so it can be read if intercepted'],
        ['HTTPS', 'HTTP secured with TLS encryption', 'Uses a certificate to authenticate the server, then encrypts all traffic. Port 443'],
        ['FTP', 'Transfers files between client and server', 'Upload and download; directory listing. Can be anonymous or need a login'],
        ['SMTP', 'Sends email', 'Used from the email client to its mail server, and between mail servers'],
        ['POP3', 'Retrieves email from a mail server', 'Downloads messages to one device and (usually) deletes them from the server'],
        ['IMAP', 'Accesses email stored on a mail server', 'Messages stay on the server and are synchronised across all devices'],
        ['SSH', 'Secure, encrypted remote access to another computer', 'Remote command line; replaces insecure Telnet; port 22']
      ]),
      h('4a. Email: who does what'),
      p('An **email server** stores mailboxes and handles sending and receiving. Your email client **sends** using **SMTP** to your mail server, which uses SMTP to pass it to the recipient\'s mail server (finding it via DNS). The recipient\'s client then **retrieves** it using **POP3** or **IMAP**. So SMTP is "push" and POP3/IMAP are "pull".'),
      table(['', 'POP3', 'IMAP'], [
        ['Where mail lives', 'Downloaded to the device, usually removed from the server', 'Stays on the server'],
        ['Multiple devices', 'Poor: mail ends up on whichever device downloaded it', 'Good: phone, laptop and webmail all show the same folders and read status'],
        ['Offline access', 'Full (it is all local)', 'Only what has been cached'],
        ['Server storage needed', 'Little', 'More']
      ]),
      h('4b. Web servers and browsers'),
      p('A **web server** stores web pages and resources and listens on ports 80/443 for HTTP(S) requests, returning the requested files (or generating them). A **web browser** is the client: it sends HTTP(S) requests, receives the HTML, CSS, JavaScript and images, and **renders** them into the page you see, requesting further resources as it finds them in the HTML.'),
      h('4c. FTP: anonymous and non-anonymous'),
      p('**FTP client software** (or a browser, or a command line) connects to an FTP server and lets the user list, upload, download, rename and delete files. **Anonymous** FTP lets anyone log in (often username "anonymous") with read-only access to public files, e.g. software downloads. **Non-anonymous** FTP requires a username and password, and gives access to that user\'s own areas with permission to upload. Plain FTP sends passwords unencrypted, which is a weakness.'),
      h('4d. SSH'),
      p('**SSH** gives an encrypted connection to a remote computer\'s command line. It is used for **remote management**: an administrator logs in to a server in a data centre and runs commands as if sitting at it. Everything, including the password, is encrypted, which is why it replaced Telnet. SSH authenticates using a password or, more securely, a key pair.'),
      p('SSH (or a similar terminal tool) can also be used to make a **TCP connection to a specific port** on a remote host and then type the application protocol\'s commands by hand. For example, connecting to a mail server on port 25 and typing SMTP commands (HELO, MAIL FROM, RCPT TO, DATA) sends an email with no email client at all; connecting to port 110 and typing USER, PASS, LIST, RETR reads mail using POP3. This shows that application protocols are just agreed text commands exchanged over a TCP connection.'),
      exercise('Exercise · TCP/IP and protocols', [
        q('Name the four layers of the TCP/IP stack in order from the top, with one job of each.', ['Application: chooses protocol/format of data', 'Transport: segments data, adds ports, ensures reliable delivery', 'Network: adds IP addresses, routing', 'Link: adds MAC addresses, transmits on the physical medium']),
        q('What is a socket? Give an example.', 'An IP address combined with a port number, e.g. 192.168.1.10:51000'),
        q('Give the well-known port for HTTP, HTTPS and SSH.', ['80', '443', '22']),
        q('Which two protocols could an email client use to retrieve mail, and which is better for someone with a phone and a laptop? Why?', 'POP3 or IMAP; IMAP, because mail stays on the server and is synchronised across devices'),
        q('Explain why the MAC address in a frame changes at each router but the IP address does not.', 'MAC addresses only identify devices on the local network, so each hop needs a new frame for the next device; IP addresses identify the final destination and are used for routing end to end', undefined, 'P'),
        q('Explain why a client is allocated a port number as well as the server having one.', 'So that replies from the server are delivered to the correct process on the client, and several connections to the same server can be told apart', undefined, 'P'),
        q('Explain how SSH could be used to send an email without using an email client.', 'Make a TCP connection to the mail server on port 25 and type the SMTP commands (HELO, MAIL FROM, RCPT TO, DATA) directly', undefined, 'E')
      ]),
      exam('A user requests a web page from a server using HTTPS.\n(a) State the purpose of each of the four layers of the TCP/IP stack as the request is sent. [4]\n(b) Explain the role of port numbers when the server replies. [2]\n(c) Describe two differences between FTP with anonymous access and FTP with non-anonymous access. [2]', 8,
        ['(a) Application: HTTPS/browser formats the request using the appropriate protocol (1)', '(a) Transport: establishes a connection, splits data into numbered segments, adds port numbers (1)', '(a) Network: adds source and destination IP addresses / routes the packets (1)', '(a) Link: adds MAC addresses / transmits over the physical connection (1)', '(b) The reply is sent to the client\'s IP address and the client port number (1)', '(b) So the data is passed to the correct application/process on the client (e.g. correct browser tab) (1)', '(c) Anonymous: no account needed/anyone can log in; non-anonymous: requires username and password (1)', '(c) Anonymous usually read-only/public files; non-anonymous can upload/access private areas (1)']),
      link('PMT\'s Advanced notes for 9.4 TCP/IP cover the stack and protocols: open them from the Notes tab on this topic.')
    ],
    summary: ['Layers: application (protocol/format), transport (TCP: ports, segments, reliability), network (IP addresses, routing), link (MAC, physical)', 'Encapsulation: each layer adds a header going down and strips it going up', 'Socket = IP address + port', 'Well-known ports (0–1023) are fixed for servers; client ports are temporary, so replies reach the right process', 'MAC: 48-bit hardware address, used hop to hop on the local network', 'HTTP 80, HTTPS 443, FTP 20/21, SSH 22, SMTP 25, POP3 110, IMAP 143', 'SMTP sends; POP3 downloads (and deletes); IMAP keeps mail on the server, synced'],
    checks: [mcq('lc-ntcp-1', T6, 2, 'Which protocol keeps email on the server and synchronises it across devices?', ['IMAP', 'POP3', 'SMTP', 'FTP'], 'IMAP leaves messages on the server.')],
    quiz: [
      mcq('lq-ntcp-1', T6, 1, 'Which protocol is used to send email from a client to a mail server?', ['SMTP', 'POP3', 'IMAP', 'HTTP'], 'SMTP sends; POP3/IMAP retrieve.'),
      mcq('lq-ntcp-2', T6, 2, 'At which layer are MAC addresses used?', ['Link', 'Network', 'Transport', 'Application'], 'Frames carry MAC addresses.'),
      mcq('lq-ntcp-3', T6, 2, 'Why was SSH adopted instead of Telnet for remote management?', ['SSH encrypts the session, including passwords', 'SSH is faster', 'Telnet cannot run commands', 'SSH uses port 80'], 'Telnet sends everything in plaintext.'),
      num('lq-ntcp-4', T6, 2, 'How many bits are in a MAC address?', 48, 0, '12 hex digits × 4 bits = 48 bits.', 'bits'),
      short('lq-ntcp-5', T6, 2, 'Explain one advantage of using a layered protocol stack.', ['Each layer can be changed/developed independently without affecting the others', 'e.g. the application does not need to know whether Wi-Fi or Ethernet is used'], 'Independence of layers.', 2)
    ]
  },

  {
    id: 'l-cs-ipaddress', topicId: T7, subject: 'cs', title: 'IP addressing, subnet masks, IPv4/IPv6, DHCP, NAT and port forwarding', minutes: 85, mode: 'learn',
    intro: 'How does a router know whether a packet is for a device on the same network or needs sending onwards? This lesson covers the network and host parts of an IP address, subnet masks and the AND calculation (with practice), IPv4 versus IPv6, public (routable) and private (non-routable) addresses, DHCP, network address translation and port forwarding.',
    blocks: [
      spec(
        'Know that an IP address is split into a network identifier part and a host identifier part (4.9.4.3)',
        'Know that networks can be divided into subnets and know how a subnet mask is used to identify the network identifier part of the IP address (4.9.4.4)',
        'Know that there are currently two standards of IP address, v4 and v6; know why v6 was introduced (4.9.4.5)',
        'Distinguish between routable and non-routable IP addresses (4.9.4.6)',
        'Explain the purpose and function of the DHCP system (4.9.4.7)',
        'Explain the basic concepts of NAT, why it is used and how it works (4.9.4.8)',
        'Explain the basic concept of port forwarding, why it is used and how it works (4.9.4.9)'
      ),
      keyterms([
        ['Network identifier', 'The leading bits of an IP address that identify which network (subnet) the host is on. All hosts on the same subnet share it.'],
        ['Host identifier', 'The remaining bits, identifying the individual device on that network.'],
        ['Subnet mask', 'A 32-bit value with 1s over the network part and 0s over the host part; ANDed with an IP address it gives the network ID.'],
        ['Subnet', 'A smaller network created by dividing a larger one, using a longer network part.'],
        ['Routable (public) address', 'A globally unique address that Internet routers will forward.'],
        ['Non-routable (private) address', 'An address reserved for use inside private networks (e.g. 192.168.x.x), which Internet routers will not forward.'],
        ['DHCP', 'Dynamic Host Configuration Protocol: automatically gives a device an IP address and other settings when it joins a network.'],
        ['NAT', 'Network Address Translation: a router swaps private addresses for its own public address on outgoing packets, and back again on replies.'],
        ['Port forwarding', 'A rule on a NAT router sending incoming traffic on a given public port to a specific private IP address and port.']
      ]),
      prior(['Convert 37 to 8-bit binary.', '00100101'], ['What is 1 AND 0? 1 AND 1?', '0 and 1: AND gives 1 only when both bits are 1'], ['What is a socket?', 'An IP address plus a port number']),

      h('Section 1: network ID and host ID'),
      p('An IPv4 address is **32 bits**, written as four 8-bit numbers (octets) in denary, e.g. 192.168.10.37. It has two parts: the **network identifier** (which network) and the **host identifier** (which device on it). Think of a postal address: the street (network) and the house number (host).'),
      p('**Why split it?** Routers do not need to know about every single device on the Internet. They only need to know how to reach each **network**. A router forwards on the network part; only the final network uses the host part. This keeps routing tables manageable.'),
      p('Two host IDs are reserved in every network: **all host bits 0** is the network address itself, and **all host bits 1** is the broadcast address (send to every host on the network). So a network with h host bits has 2^h addresses but **2^h − 2** usable host addresses.'),

      h('Section 2: subnet masks'),
      p('How does a device know where the network part ends? The **subnet mask**. It has 1s for every network bit and 0s for every host bit, e.g. 255.255.255.0 = 11111111.11111111.11111111.00000000 (24 network bits, often written /24). **ANDing** the IP address with the mask keeps the network bits and zeroes the host bits, leaving the network ID.'),
      diagram(subnetGrid, 'Bitwise AND of 192.168.10.37 with 255.255.255.0. Where the mask is 1 the address bit is kept; where it is 0 the result is 0. The network ID is 192.168.10.0.'),
      p('**Why a device needs this:** before sending, a host ANDs its own IP with the mask and the destination IP with the mask. If the two network IDs are the **same**, the destination is on the local network and the frame is sent straight to it. If they **differ**, the packet goes to the **default gateway** (the router) to be sent onwards.'),
      ex('Same subnet? 192.168.10.37 and 192.168.10.200 with mask 255.255.255.192', 'Are 192.168.10.37 and 192.168.10.200 on the same subnet if the subnet mask is 255.255.255.192?', [
        'The first three octets of the mask are 255, so those octets are kept as they are: 192.168.10 for both.',
        'Fourth octet of the mask: 192 = 11000000 (only the top 2 bits are network bits).',
        '37 = 00100101. AND 11000000 = 00000000 = 0. Network ID 192.168.10.0.',
        '200 = 11001000. AND 11000000 = 11000000 = 192. Network ID 192.168.10.192.',
        'Different network IDs, so they are on **different subnets**: traffic between them must go through a router.'
      ], 'No: network IDs 192.168.10.0 and 192.168.10.192'),
      ex('A /20 example: find the network ID of 130.25.77.140 with mask 255.255.240.0', 'Find the network ID of 130.25.77.140 with subnet mask 255.255.240.0, and the number of usable hosts.', [
        'Octets 1 and 2 of the mask are 255: keep 130.25.',
        'Octet 3 of the mask is 240 = 11110000. 77 = 01001101. AND gives 01000000 = 64.',
        'Octet 4 of the mask is 0, so the result is 0.',
        'Network ID: 130.25.64.0. Network bits = 8 + 8 + 4 = 20, so it is a /20 network.',
        'Host bits = 32 − 20 = 12, giving 2¹² − 2 = 4094 usable host addresses.'
      ], '130.25.64.0; 4094 hosts'),
      ex('How many hosts in a /26?', 'How many usable host addresses does a /26 network have?', [
        'Host bits = 32 − 26 = 6.',
        'Addresses = 2⁶ = 64. Usable hosts = 64 − 2 = 62 (network and broadcast addresses reserved).',
        'For example 192.168.10.64/26 runs from 192.168.10.64 (network) to 192.168.10.127 (broadcast); hosts are .65 to .126.'
      ], '62'),
      p('**Why subnet?** Dividing a big network into subnets (e.g. one per department) limits **broadcast traffic** to each subnet, improves **security** (a router or firewall can control traffic between subnets) and makes the network easier to manage.'),
      tryIt(num('lnip-1', T7, 2, 'How many usable host addresses are there in a network with subnet mask 255.255.255.0?', 254, 0, '8 host bits: 2⁸ − 2 = 254 (network and broadcast addresses excluded).')),
      tryIt(short('lnip-2', T7, 3, 'Find the network ID of 172.16.45.130 with subnet mask 255.255.255.128. Show your working.', ['First three octets kept: 172.16.45', '130 = 10000010, 128 = 10000000; AND = 10000000 = 128', 'Network ID 172.16.45.128'], 'AND the fourth octet bit by bit.', 3)),

      h('Section 3: IPv4 and IPv6'),
      p('IPv4 uses 32 bits, giving 2³² = **4,294,967,296** addresses (about 4.3 billion). That sounded huge in the 1980s, but with billions of phones, laptops and smart devices (the Internet of Things), and addresses allocated in large blocks, the supply of public IPv4 addresses has **run out**.'),
      p('**IPv6** uses **128 bits**, giving 2¹²⁸ ≈ **3.4 × 10³⁸** addresses, enough for every device for the foreseeable future. It is written as eight groups of four hex digits separated by colons, e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334 (leading zeros in a group can be dropped and one run of zero groups can be replaced by ::, giving 2001:db8:85a3::8a2e:370:7334).'),
      table(['', 'IPv4', 'IPv6'], [
        ['Length', '32 bits', '128 bits'],
        ['Notation', 'Four denary octets, e.g. 81.2.69.160', 'Eight groups of hex, e.g. 2001:db8::1'],
        ['Number of addresses', '≈ 4.3 × 10⁹', '≈ 3.4 × 10³⁸'],
        ['Why introduced', '', 'IPv4 addresses ran out; also removes the need for NAT, and has built-in security features and simpler headers']
      ]),
      watch('NAT and private addresses (below) are what kept IPv4 going after addresses ran out: a whole household shares one public address.'),

      h('Section 4: routable and non-routable addresses'),
      p('Some IPv4 ranges are reserved for **private** networks and are **non-routable**: Internet routers will not forward packets addressed to them. Any home or school network can reuse them, because they are never seen on the Internet.'),
      table(['Private (non-routable) range', 'Example'], [
        ['10.0.0.0 to 10.255.255.255', '10.4.17.2'],
        ['172.16.0.0 to 172.31.255.255', '172.20.1.5'],
        ['192.168.0.0 to 192.168.255.255', '192.168.1.10 (most home routers)']
      ]),
      p('**Routable (public)** addresses are globally unique, allocated through the Internet registries, and are forwarded by Internet routers. **Why have both?** Private addresses save public addresses (thousands of devices hide behind one public address) and add a layer of security, as devices with private addresses cannot be reached directly from outside.'),

      h('Section 5: DHCP'),
      p('Every device on a network needs a unique IP address, plus the subnet mask, the default gateway address and a DNS server address. Configuring this by hand (a **static** address) on every phone and laptop would be slow and error-prone, and two devices might be given the same address. **DHCP** does it automatically: a DHCP server (usually inside the home router) holds a **pool** of addresses and leases them out.'),
      diagram(dhcpPic, 'The four DHCP messages (DORA). The new device has no address yet, so it broadcasts to find a DHCP server. The address is leased for a fixed time and returned to the pool afterwards.'),
      table(['Step', 'Message', 'Why'], [
        ['1', 'Discover: client broadcasts', 'It does not have an IP address or know the server\'s address, so it must broadcast to everyone on the network'],
        ['2', 'Offer: server offers an unused address from the pool', 'Plus the lease time'],
        ['3', 'Request: client asks to use that address', 'Broadcast so that any other DHCP servers that made offers know theirs was declined'],
        ['4', 'Acknowledge: server confirms', 'Sends the subnet mask, default gateway and DNS server; the address is marked as in use']
      ]),
      p('**Why leases?** When a device leaves (your friend\'s phone goes home), its address returns to the pool after the lease expires. A small pool can serve many more devices than it holds, as long as they are not all present at once. Servers and printers are usually given **static** addresses (or reserved DHCP addresses) so other devices can always find them.'),

      h('Section 6: NAT'),
      p('Devices on a home network have **private** addresses, which cannot be used on the Internet. **Network Address Translation** on the router fixes this. The router has one **public** IP address. When a device sends a packet out, the router replaces the private source IP (and usually the source port) with its own public IP and a new port, and records the mapping in a **NAT table**. When the reply arrives at that public port, the router looks up the table and swaps the destination back to the private address and port.'),
      diagram(natPic, 'NAT. Two devices both use client port 51000; the router gives them different public ports (62001, 62002) so replies can be told apart. The web server only ever sees 81.2.69.160.'),
      ex('One request through NAT', 'Laptop 192.168.1.10 requests a page from 151.101.0.81:443 through a NAT router with public IP 81.2.69.160. Trace the addresses.', [
        'Laptop 192.168.1.10 sends a packet from port 51000 to 151.101.0.81:443.',
        'The router rewrites the source to 81.2.69.160:62001 and stores 192.168.1.10:51000 ↔ 62001 in its NAT table.',
        'The web server replies to 81.2.69.160:62001.',
        'The router finds 62001 in the table and rewrites the destination to 192.168.1.10:51000, then forwards it on the LAN.',
        'Why change the port too: two devices might use the same client port, and the public port is the only thing that tells their replies apart.'
      ], 'Out: source becomes 81.2.69.160:62001; back: destination becomes 192.168.1.10:51000'),
      table(['Why use NAT', ''], [
        ['Conserves IPv4 addresses', 'Many devices share one public address'],
        ['Security', 'Unsolicited incoming packets have no NAT table entry, so they are dropped; internal addresses are hidden'],
        ['Flexibility', 'The internal network can be renumbered without needing new public addresses']
      ]),

      h('Section 7: port forwarding'),
      p('NAT\'s security benefit is also a problem: what if you **want** outside devices to start a connection to a device inside, such as a game server or home web server on 192.168.1.20? An incoming packet to the router\'s public address has no NAT table entry, so the router does not know which internal device should get it.'),
      p('**Port forwarding** is a rule set up on the router: "any packet arriving at public port X goes to private IP address Y, port Z". For example, forward public port 8080 to 192.168.1.20:80. Then a client on the Internet connects to 81.2.69.160:8080, and the router rewrites the destination to 192.168.1.20:80 and passes it on. Replies are translated back as with ordinary NAT.'),
      mistake('NAT handles connections **started from inside**. Port forwarding is needed for connections **started from outside** to a server on the private network. Exam questions often ask you to explain why NAT alone is not enough for a home server.'),
      exercise('Exercise · IP addressing', [
        q('Find the network ID of 192.168.5.77 with subnet mask 255.255.255.0.', '192.168.5.0'),
        q('Find the network ID of 10.12.200.9 with mask 255.255.192.0.', ['200 = 11001000, 192 = 11000000; AND = 11000000 = 192', 'Network ID 10.12.192.0']),
        q('How many usable host addresses does a /27 network have?', '32 − 27 = 5 host bits; 2⁵ − 2 = 30'),
        q('Are 192.168.1.100 and 192.168.1.130 on the same subnet with mask 255.255.255.128? Show why.', ['100 AND 128 = 0 → 192.168.1.0', '130 AND 128 = 128 → 192.168.1.128', 'Different network IDs, so different subnets']),
        q('Give two reasons IPv6 was introduced.', ['IPv4 addresses (≈4.3 billion) have run out / not enough for IoT and growing number of devices', 'Removes need for NAT; built-in security; simpler header']),
        q('Explain why the DHCP Discover message is broadcast.', 'The new device has no IP address yet and does not know the address of the DHCP server', undefined, 'P'),
        q('Explain why the router changes the source port as well as the source IP address during NAT.', 'Two internal devices might use the same source port; giving each a unique public port lets the router tell replies apart and send each to the correct device', undefined, 'P'),
        q('A student runs a game server on 192.168.1.20 port 25565 at home. Explain what must be configured so friends on the Internet can connect, and why.', 'Port forwarding on the router: incoming traffic to a chosen public port (e.g. 25565) is forwarded to 192.168.1.20:25565. Without it, unsolicited incoming packets have no NAT entry and are dropped, and the private address is not routable', undefined, 'E')
      ]),
      exam('A school network uses private IP addresses and connects to the Internet through a router that performs network address translation (NAT).\n(a) Explain why private IP addresses are described as non-routable. [1]\n(b) A computer has IP address 10.1.37.200 and subnet mask 255.255.255.224. Calculate the network identifier. Show your working. [2]\n(c) Explain how NAT allows a computer on the school network to receive a web page from a web server on the Internet. [4]\n(d) Explain why IPv6 was introduced. [2]', 9,
        ['(a) Internet routers will not forward packets addressed to them / they are not unique on the Internet (1)', '(b) 200 = 11001000, 224 = 11100000 (1)', '(b) AND gives 11000000 = 192, so network ID 10.1.37.192 (1)', '(c) Router replaces the private source IP address with its own public IP address (1)', '(c) And allocates a (unique) port number, recording the mapping in a NAT table (1)', '(c) The web server sends the reply to the router\'s public IP and port (1)', '(c) The router looks up the table and forwards the reply to the private IP address/port of the computer (1)', '(d) The number of IPv4 addresses (32-bit, ≈4.3 billion) is insufficient/has run out (1)', '(d) Due to the growing number of Internet-connected devices, e.g. IoT; IPv6 is 128-bit giving far more addresses (1)'],
        'In (b), show the binary of both the octet and the mask; a bare answer with no working can lose the method mark.'),
      stretch('Stretch: CIDR and choosing a mask', [
        p('Old "classful" addressing gave out networks only as /8, /16 or /24, wasting huge numbers of addresses. **CIDR** (Classless Inter-Domain Routing) allows any prefix length. To give a department of 50 devices its own subnet you need h host bits with 2^h − 2 ≥ 50, so h = 6 (62 hosts) and the prefix is /26, mask 255.255.255.192. Routers can also **aggregate** many small networks into one routing-table entry: 192.168.0.0/24 to 192.168.3.0/24 can be advertised as the single route 192.168.0.0/22.')
      ]),
      link('PMT\'s Advanced notes for 9.4 IP addressing, DHCP and NAT: open them from the Notes tab on this topic.')
    ],
    summary: ['IP address = network ID + host ID; routers forward using the network part', 'Subnet mask: 1s over the network part; IP AND mask = network ID; same network ID → same subnet, else via the gateway', 'Usable hosts = 2^(host bits) − 2', 'IPv4 32-bit (≈4.3 × 10⁹ addresses, run out); IPv6 128-bit (≈3.4 × 10³⁸), hex groups', 'Private ranges 10/8, 172.16–31, 192.168 are non-routable', 'DHCP: Discover, Offer, Request, Acknowledge; leases addresses from a pool with mask, gateway, DNS', 'NAT: router swaps private IP:port for public IP:port, recorded in a NAT table', 'Port forwarding: lets connections started from outside reach a private server'],
    checks: [mcq('lc-nip-1', T7, 2, 'What is the network ID of 192.168.10.70 with mask 255.255.255.192?', ['192.168.10.64', '192.168.10.0', '192.168.10.70', '192.168.10.192'], '70 = 01000110, AND 11000000 = 01000000 = 64.')],
    quiz: [
      mcq('lq-nip-1', T7, 1, 'Which of these is a private (non-routable) address?', ['192.168.0.15', '81.2.69.160', '8.8.8.8', '151.101.0.81'], '192.168.x.x is a private range.'),
      mcq('lq-nip-2', T7, 2, 'In the DHCP process, which message comes immediately after Offer?', ['Request', 'Discover', 'Acknowledge', 'Release'], 'DORA: Discover, Offer, Request, Acknowledge.'),
      num('lq-nip-3', T7, 2, 'How many usable host addresses are there in a /28 network?', 14, 0, '4 host bits: 2⁴ − 2 = 14.'),
      num('lq-nip-4', T7, 3, 'An IP address 130.25.77.140 has mask 255.255.240.0. What is the third octet of its network ID?', 64, 0, '77 = 01001101, 240 = 11110000; AND = 01000000 = 64.'),
      short('lq-nip-5', T7, 2, 'Explain why port forwarding is needed to run a web server on a home network that uses NAT.', ['Incoming connections from outside have no entry in the NAT table, so the router would drop them / not know which device to send them to', 'Port forwarding maps a public port to the server\'s private IP address and port'], 'Unsolicited inbound traffic.', 2)
    ]
  },

  {
    id: 'l-cs-clientmodel', topicId: T8, subject: 'cs', title: 'Client-server, WebSockets, CRUD and REST, JSON vs XML, thin and thick clients', minutes: 70, mode: 'learn',
    intro: 'Most of the Internet runs on one pattern: a client asks, a server answers. This lesson covers the client-server model, the WebSocket protocol for two-way connections, how web CRUD applications map onto REST and HTTP methods, why JSON is usually preferred to XML, and the trade-offs between thin- and thick-client computing.',
    blocks: [
      spec(
        'Know the client-server model: client sends a request message to a server, server responds to the request by returning a response message to the client (4.9.4.10)',
        'Know that the WebSocket specification defines a full-duplex communication channel over a single TCP connection (4.9.4.10)',
        'Be familiar with the principles of Web CRUD applications and REST: CRUD is Create, Retrieve, Update, Delete; REST allows JavaScript to talk to the server through HTTP; know the HTTP request methods GET, POST, DELETE, PUT and their database equivalents SELECT, INSERT, DELETE, UPDATE (4.9.4.10)',
        'Compare JSON with XML (4.9.4.10)',
        'Compare and contrast thin-client computing with thick-client computing (4.9.4.11)'
      ),
      keyterms([
        ['Client-server model', 'A client sends a request to a server; the server processes it and sends back a response.'],
        ['WebSocket', 'A protocol giving a persistent, full-duplex (both directions at once) connection between browser and server over one TCP connection.'],
        ['Full duplex', 'Data can travel in both directions at the same time.'],
        ['CRUD', 'Create, Retrieve, Update, Delete: the four basic operations on stored data.'],
        ['REST', 'Representational State Transfer: a style of API where resources are identified by URLs and manipulated with standard HTTP methods.'],
        ['API', 'Application programming interface: a defined set of requests a program can make to another.'],
        ['JSON', 'JavaScript Object Notation: a lightweight text format of name/value pairs and arrays.'],
        ['XML', 'Extensible Markup Language: a text format using opening and closing tags.'],
        ['Thin client', 'A computer that relies on a server for most processing and storage.'],
        ['Thick (fat) client', 'A computer that does most processing and storage locally.']
      ]),
      prior(['Which SQL command retrieves data?', 'SELECT'], ['Which port does HTTPS use?', '443'], ['What is a protocol?', 'An agreed set of rules for communication']),

      h('Section 1: the client-server model'),
      p('The **client** (e.g. a browser or an app) sends a **request message**; the **server** waits for requests, processes them (perhaps querying a database) and returns a **response message**. Servers are powerful, always-on machines serving many clients at once; clients only need to know how to ask.'),
      p('**Why use it?** Data and processing live in one central place, so it is easier to secure, back up and update: change the server once and every client sees it. The cost: if the server fails, nobody can use the service, and a busy server can become a bottleneck.'),
      table(['Client-server', 'Peer-to-peer (for contrast)'], [
        ['Central server provides the resources', 'Every peer can be both client and server'],
        ['Easier to secure, back up and manage centrally', 'No single point of failure; load is shared'],
        ['Server can be a bottleneck / single point of failure', 'Harder to manage, back up and secure']
      ]),

      h('Section 2: WebSockets'),
      p('Ordinary HTTP is strictly request-response: the server can **only** send something when the client asks. For a live chat, a multiplayer game or live sports scores, the client would have to keep asking "anything new?" (polling), wasting bandwidth and adding delay, and each request carries bulky HTTP headers.'),
      p('The **WebSocket** protocol solves this. The browser sends one HTTP request asking to **upgrade** the connection; if the server agrees, that TCP connection stays open as a **full-duplex** channel. Either side can send a message at any time, in both directions at once, with very small headers, until one side closes it.'),
      table(['', 'HTTP request-response', 'WebSocket'], [
        ['Connection', 'Usually a new request for each exchange', 'One persistent TCP connection'],
        ['Who can start a message?', 'Only the client', 'Either side, at any time'],
        ['Direction', 'One way at a time', 'Full duplex'],
        ['Overhead per message', 'Large HTTP headers', 'Tiny frame headers'],
        ['Good for', 'Fetching pages and resources', 'Chat, games, live dashboards, collaborative editing']
      ]),

      h('Section 3: CRUD and REST'),
      p('Most web applications store data in a database and let users do four things with it: **C**reate, **R**etrieve, **U**pdate and **D**elete it (**CRUD**). A **REST** API exposes the data as **resources** with URLs (e.g. /api/students/42) and uses the standard **HTTP methods** to act on them. JavaScript running in the browser sends these HTTP requests to the server; the server runs the matching SQL and returns the result, usually as JSON.'),
      diagram(restPic, 'A REST request. The browser\'s JavaScript sends GET /api/students/42; the server runs the equivalent SELECT, then returns the row as JSON for the page to display.'),
      table(['CRUD', 'HTTP method', 'SQL equivalent', 'Example request'], [
        ['Create', 'POST', 'INSERT', 'POST /api/students with the new student in the body'],
        ['Retrieve', 'GET', 'SELECT', 'GET /api/students/42'],
        ['Update', 'PUT', 'UPDATE', 'PUT /api/students/42 with the new details'],
        ['Delete', 'DELETE', 'DELETE', 'DELETE /api/students/42']
      ]),
      p('**Why REST?** It uses HTTP, which every browser, phone and server already speaks, so any client can use the API. Each request contains everything needed to process it (the server does not need to remember earlier requests), which makes servers simpler and easier to scale. The front end and the database are separated: the browser never sends SQL, so the server can validate everything first.'),
      watch('Learn the pairs exactly: POST ↔ INSERT, GET ↔ SELECT, PUT ↔ UPDATE, DELETE ↔ DELETE. A common slip is pairing POST with UPDATE.'),
      tryIt(mcq('lncm-1', T8, 1, 'Which HTTP method corresponds to the SQL INSERT command?', ['POST', 'GET', 'PUT', 'DELETE'], 'POST creates a new resource.')),

      h('Section 4: JSON and XML'),
      p('The server needs a format to send data back. The same student record in both:'),
      table(['JSON', 'XML'], [
        ['{"id": 42, "name": "Sam", "form": "13B", "subjects": ["Maths", "CS"]}', '<student><id>42</id><name>Sam</name><form>13B</form><subjects><subject>Maths</subject><subject>CS</subject></subjects></student>']
      ]),
      table(['Criterion', 'JSON', 'XML'], [
        ['Human readability', 'Easier: compact, less clutter', 'Harder: every value wrapped in opening and closing tags'],
        ['Size', 'More compact, so quicker to transmit', 'Larger, because of repeated tag names'],
        ['Ease of creating', 'Easier: maps directly onto objects/arrays in code', 'More to write'],
        ['Parsing', 'Easier and faster: JavaScript can parse it directly into an object', 'Needs an XML parser; slower'],
        ['Flexibility', 'Less: limited data types', 'More: attributes, namespaces, schemas for validation, any structure']
      ]),
      p('**Conclusion:** for web APIs JSON is usually preferred because it is smaller, faster and maps straight onto JavaScript objects. XML is still used where its extra flexibility and validation are worth the size (e.g. document formats and some older enterprise systems).'),

      h('Section 5: thin-client and thick-client computing'),
      p('A **thin client** does very little itself: it displays output, takes input and sends it to a powerful server that does the processing and stores the data (e.g. a school\'s cloud desktops, a Chromebook with web apps). A **thick client** has its own processing power, storage and software, and can work independently, using a server only for some things (e.g. a gaming PC).'),
      table(['', 'Thin client', 'Thick client'], [
        ['Cost per device', 'Cheap: low-spec hardware', 'Expensive: powerful hardware'],
        ['Server', 'Needs a powerful (expensive) server', 'Server can be less powerful'],
        ['Network dependence', 'Unusable if the network/server fails; needs good bandwidth', 'Can work offline; less network traffic'],
        ['Management and updates', 'Easy: software installed and updated once, on the server', 'Harder: each machine must be updated'],
        ['Security', 'Data held centrally: easier to secure and back up', 'Data spread across machines; more to protect'],
        ['Performance', 'Can slow down if many clients use the server at once', 'Not affected by other users; good for heavy local work (games, video editing)']
      ]),
      ex('Choosing for a scenario', 'Should a call centre and a video production studio use thin or thick clients?', [
        'A call centre: 200 staff use the same few applications; the company wants low costs and easy updates. **Thin clients**: cheap devices, software maintained once, data secure on the server.',
        'A video production studio: staff edit large 4K video files. **Thick clients**: the processing is heavy and the files are huge, so sending everything over the network to a server would be slow.',
        'Why: match where the processing should happen to the cost, network reliability, workload and management needs.'
      ], 'Call centre: thin clients. Studio: thick clients'),
      exercise('Exercise · Client-server', [
        q('Describe the client-server model.', 'The client sends a request message to the server; the server processes it and returns a response message to the client'),
        q('What does full duplex mean, and why is it useful for an online chat application?', 'Data can be sent in both directions at the same time; messages from the server (other users) can be pushed instantly without the client having to request them'),
        q('Give the HTTP method and the SQL command for each CRUD operation.', ['Create: POST, INSERT', 'Retrieve: GET, SELECT', 'Update: PUT, UPDATE', 'Delete: DELETE, DELETE']),
        q('Write the HTTP request that would update the details of product 17 in a REST API at /api/products.', 'PUT /api/products/17 (with the new details in the request body)'),
        q('Give two reasons JSON is often preferred to XML for a web API.', ['More compact so quicker to transmit', 'Easier/faster to parse, maps directly to JavaScript objects; easier to read and write'], undefined, 'P'),
        q('Explain why a WebSocket is more efficient than repeatedly polling a server using HTTP.', 'One connection stays open, so no repeated connection set-up or large headers; the server pushes data only when there is something new, so no wasted requests and lower latency', undefined, 'P'),
        q('A school is deciding whether to use thin clients in its library. Discuss two advantages and two disadvantages.', ['Advantages: cheaper devices; centralised updates and backups; data more secure', 'Disadvantages: needs a powerful server; if the network/server fails no one can work; performance falls when many use it at once'], undefined, 'E')
      ]),
      exam('An online shop uses a web CRUD application with a REST API. The browser communicates with the server using HTTP, and the server stores data in a relational database.\n(a) A customer views the details of a product. State the HTTP request method used and the SQL command the server would execute. [2]\n(b) The shop adds a live chat feature using the WebSocket protocol. Explain why WebSocket is more suitable than standard HTTP requests for this feature. [3]\n(c) The API returns data in JSON format. Compare JSON with XML. [3]', 8,
        ['(a) GET (1)', '(a) SELECT (1)', '(b) WebSocket provides a full-duplex channel / both can send at the same time (1)', '(b) Over a single persistent TCP connection, so no need to set up a new connection/request for every message (1)', '(b) The server can push new messages to the client as soon as they arrive, without the client polling / lower latency / less overhead (1)', '(c) JSON is more compact / XML larger due to tags (1)', '(c) JSON is easier for humans to read / quicker to write (1)', '(c) JSON is easier and faster to parse (maps directly to objects in JavaScript) (1)', '(c) XML is more flexible / supports validation with schemas (1) [max 3 for (c)]'],
        'In "compare" questions, each point should state something about both: "JSON is more compact than XML, which repeats tag names", not just "JSON is compact".'),
      link('PMT\'s Advanced notes for 9.4 Client-server model, and thin vs thick client: open them from the Notes tab on this topic.')
    ],
    summary: ['Client-server: client sends a request message, server returns a response message', 'WebSocket: persistent, full-duplex channel over one TCP connection; server can push data', 'CRUD ↔ HTTP ↔ SQL: Create POST INSERT, Retrieve GET SELECT, Update PUT UPDATE, Delete DELETE DELETE', 'REST: resources identified by URLs, manipulated with HTTP methods; lets JavaScript talk to the server', 'JSON: compact, readable, easy to parse; XML: verbose but more flexible, supports validation', 'Thin client: server does the work (cheap devices, central management, network-dependent). Thick client: local processing (works offline, costly, harder to manage)'],
    checks: [mcq('lc-ncm-1', T8, 2, 'Which feature of WebSockets lets a server send live updates without the client asking?', ['A full-duplex persistent connection', 'Using port 21', 'JSON formatting', 'Using UDP instead of TCP'], 'The connection stays open in both directions.')],
    quiz: [
      mcq('lq-ncm-1', T8, 1, 'Which HTTP method is equivalent to the SQL UPDATE command?', ['PUT', 'POST', 'GET', 'PATCH'], 'PUT replaces/updates a resource.'),
      mcq('lq-ncm-2', T8, 2, 'Which is an advantage of a thin client over a thick client?', ['Software can be updated centrally on the server', 'It works without a network', 'It does not need a server', 'It is better for video editing'], 'Thin clients are managed centrally.'),
      mcq('lq-ncm-3', T8, 2, 'Why is JSON usually quicker to transmit than XML?', ['It is more compact, without repeated closing tags', 'It is binary', 'It is compressed automatically', 'It uses UDP'], 'XML repeats tag names.'),
      mcq('lq-ncm-4', T8, 2, 'In a REST API, DELETE /api/orders/9 would cause the server to run which SQL command?', ['DELETE', 'DROP', 'UPDATE', 'SELECT'], 'DELETE ↔ DELETE (DROP would remove the whole table).'),
      short('lq-ncm-5', T8, 3, 'Compare thin-client and thick-client computing (three points).', ['Thin: processing and storage on server; thick: done locally', 'Thin: cheaper devices but needs powerful server and reliable network; thick: works offline', 'Thin: easier central management/updates/security; thick: each machine maintained separately'], 'Make each point about both.', 3)
    ]
  }
]
