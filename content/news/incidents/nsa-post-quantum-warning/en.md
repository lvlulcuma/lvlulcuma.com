---
# An incident breakdown → lvlulcuma.com/en/news/incidents/nsa-post-quantum-warning/
title: "A “galactic” attack on post-quantum math and an NSA warning not to wait"
dek: "On 30 November 2026, Anthropic published a theoretical quantum attack on the lattice math behind ML-KEM and ML-DSA. On 2 December, the NSA told US national security systems to move to post-quantum cryptography immediately, citing undisclosed discoveries by AI companies, while US agencies said there is no immediate and widespread threat."
type: rules
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-30        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Owners, operators and vendors of US national security systems, whom the NSA told to act first; in the longer run, every organization that relies on public-key encryption and digital signatures. No organization has reported an attack."
sector: "Cryptography; government and national security systems"
entry: "No break-in. AI companies disclosed new cryptography discoveries to the US government. The only one made public is a theoretical quantum attack that would need a large quantum computer and doesn't work at today's key sizes."
impact: "No known break of encryption in use. The NSA wants national security systems to speed up their move to post-quantum cryptography now, Anthropic says its results lower its long-term confidence in structured lattices, and what the other discoveries are hasn't been made public."
timeline:
  - date: 2026-11-16
    text: "Anthropic first shares its lattice results with several members of the Cryptography Incident Review Group (CIRG), a newly formed panel of 21 cryptographers, the group later says."
  - date: 2026-11-29
    text: "Elon Musk replies “I've heard this from a few people” to a post on X claiming an AI lab may have cracked 2048-bit RSA, adding to days of rumors."
  - date: 2026-11-30
    text: "In the evening, Anthropic publishes four papers on lattice cryptography, found with unreleased Claude models. It says the results have no practical consequences for today's systems. The papers aren't about RSA."
  - date: 2026-12-01
    text: "MIT Technology Review and Fortune report CIRG's first assessment: the attack falls far short of breaking the NIST standards, and its scale is “galactic”."
  - date: 2026-12-02
    text: "The NSA advises the owners, operators and vendors of national security systems to “immediately accelerate” their move to post-quantum cryptography, and publishes a technical advisory, “Immediate Actions to Push Toward Post-Quantum”."
  - date: 2026-12-02
    text: "The Office of the National Cyber Director, the NSA and CISA say recent AI advances “do not present an immediate and widespread threat” to cryptography."
  - date: 2026-12-02
    text: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle issue a joint statement backing a faster move to NIST's post-quantum algorithms. The UK's NCSC says its own migration timeline is unchanged."
detect:
  - "Find the cryptography you already use: TLS handshakes, VPNs, SSH keys, certificates, and code and firmware signing keys that rely on RSA or elliptic curves. This inventory is the NSA's first step, before assessing risk and deciding what to replace first."
  - "Look for systems that can't negotiate TLS 1.3 or post-quantum key exchange. The NSA's advisory suggests isolating what can't be upgraded and watching live traffic for weak cryptography."
  - "Treat posts claiming that RSA or another algorithm is “broken” with caution until researchers or an agency publish details. This week's RSA rumor turned out to be about different math."
check:
  - "Turn on TLS 1.3 with the post-quantum key exchange your software offers. Where TLS 1.3 isn't available, the NSA names TLS 1.2 with CNSA 1.0 algorithms as a stopgap."
  - "Ask vendors when their products will support NIST's post-quantum algorithms, and write it into new purchases, as the NSA asks national security systems to do with CNSA 2.0."
  - "Start with what is hardest to change later: firmware signatures and hardware roots of trust, which the NSA says may be difficult or impossible to update once a device is bought."
  - "Build for crypto-agility, so algorithms can be swapped quickly, and use the highest standardized security level each application supports, as CIRG advises."
unknown:
  - "What the discoveries AI companies disclosed to the US government are and which algorithms they affect. The NSA's announcement and the joint statement name neither."
  - "Whether the NSA's warning refers to Anthropic's lattice papers or to something else. Cloudflare's CEO said “Yes, we were briefed on something. Yes, it's a big deal,” but what the briefing covered hasn't been published."
  - "Why the NSA's technical advisory, as quoted by CSO Online, asks to flag elliptic curves other than P-384 and P-521, and EdDSA. The cryptographer Filippo Valsorda reads it as a sign that curves such as P-256, X25519 and Ed25519 may be weaker than thought; the NSA hasn't said so."
  - "Whether the new quantum attack can be improved enough to matter. CIRG expects it to be improved soon, but says the key question is whether that lowers the cost of breaking the NIST standards."
jobs: [cryptographer, cryptography-engineer, pki-engineer, security-architect, ciso]
topics: [post-quantum-migration, pqc-cryptanalysis, quantum-cryptanalysis, public-key-crypto, crypto-governance, cryptography-basics]
sources:
  - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
  - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
    url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
  - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
    url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
  - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
    url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
  - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
    url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
  - name: "The Quantum Insider: Anthropic Finds Theoretical Quantum Attack on Math Behind U.S. Security Standards"
    url: "https://thequantuminsider.com/2026/11/30/anthropic-finds-theoretical-quantum-attack-on-math-behind-u-s-security-standards/"
  - name: "Breaking Defense: NSA urges ‘immediate’ shift to post-quantum encryption for National Security Systems"
    url: "https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/"
  - name: "The Hacker News: NSA Urges Immediate Post-Quantum Migration After Undisclosed AI Cryptography Discoveries"
    url: "https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html"
  - name: "CSO Online: NSA urges immediate post-quantum shift after AI labs report cryptography breakthroughs"
    url: "https://www.csoonline.com/article/4256210/nsa-urges-immediate-post-quantum-shift-after-ai-labs-report-cryptography-breakthroughs.html"
  - name: "eWeek: NSA Urges Faster Post-Quantum Migration: What Security Teams Can Check"
    url: "https://www.eweek.com/news/nsa-post-quantum-cryptography-migration/"
  - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
    url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
---

Most encryption on the internet today relies on RSA or elliptic curves, which a large enough quantum computer could break. Post-quantum cryptography replaces them with math that quantum computers aren't expected to solve. The first standards, among them ML-KEM for setting up keys and ML-DSA for signatures, are built on lattices, and governments and tech companies are already rolling them out.

At the end of November, rumors spread online that an AI lab had broken RSA. What Anthropic published on the evening of 30 November was different: four papers on lattice math, found with unreleased Claude models and with their main results checked by the Lean proof assistant. The headline result is a quantum algorithm that solves some of the math problems under ML-KEM and ML-DSA faster than known methods, but only for key sizes much larger than anyone uses. “For real-world key sizes, the method is still dramatically slower than the methods that already exist,” Anthropic said, adding that the results “lower our long-term confidence in structured lattices”.

The Cryptography Incident Review Group, a panel of 21 cryptographers, some of whom saw the work early, agreed. Breaking even the smallest standard settings this way would take far more than 2¹⁰⁰⁰ quantum operations, it said: the attack's scale is “galactic”. Its advice was to keep moving to post-quantum cryptography, since waiting leaves systems on algorithms a quantum computer could break far more easily.

On 2 December, the NSA went further. It told the owners, operators and vendors of US national security systems to “immediately accelerate” their transition, because frontier AI companies had disclosed “recent discoveries that impact the security of some cryptographic systems currently in use”. It named neither the companies nor the algorithms. The same day, the White House's cyber office, the NSA and CISA said those advances don't present an immediate and widespread threat, and eight big tech companies urged everyone to speed up. For most organizations the practical answer is the same as before, only sooner: know where your cryptography is, turn on post-quantum options where they exist, and be able to swap algorithms quickly.
