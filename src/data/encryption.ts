import type { Module } from '../types';

export const encryptionModules: Module[] = [
  {
    id: 'enc-classical-ciphers',
    title: 'Classical Ciphers',
    summary: 'The basics of hiding messages before computers existed — substitution, Caesar ciphers, and why they break.',
    estMinutes: 12,
    video: { youtubeId: 'fdKze86foTc', title: 'What is the Caesar Cipher and How to Decipher It' },
    content: [
      { type: 'heading', text: 'Hiding messages is an old problem' },
      {
        type: 'paragraph',
        text:
          'Long before computers, people needed to send secrets that enemies, rivals, or nosy neighbors could not read. The field built to solve this is called cryptography — from Greek words meaning "hidden writing." Every modern encryption system, including the ones protecting your bank app right now, grew out of ideas first worked out with pen and paper.',
      },
      { type: 'heading', text: 'The Caesar cipher' },
      {
        type: 'paragraph',
        text:
          'One of the oldest known ciphers is named after Julius Caesar, who reportedly used it to protect military messages. The idea is simple: shift every letter in the message forward by a fixed number of positions in the alphabet. With a shift of 3, A becomes D, B becomes E, and so on, wrapping back to A after Z.',
      },
      {
        type: 'code',
        lang: 'text',
        code: 'Plaintext:   ATTACK AT DAWN\nShift by 3:  DWWDFN DW GDZQ',
      },
      {
        type: 'paragraph',
        text:
          'To decrypt, the receiver just shifts every letter backward by the same amount. The "key" here is a single number from 1 to 25 — which is also the cipher\'s biggest weakness: there are only 25 possible shifts, so anyone can simply try all of them in seconds.',
      },
      { type: 'heading', text: 'Substitution ciphers' },
      {
        type: 'paragraph',
        text:
          'A more general approach is the substitution cipher: instead of a fixed shift, you scramble the whole alphabet into any order you like and swap each letter for its scrambled partner. This has 26! (factorial) possible arrangements — an astronomically large number, far too many to try one by one. Surely that makes it unbreakable?',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'A huge key space does not automatically mean a cipher is secure. Substitution ciphers were broken centuries ago, not by guessing keys, but by exploiting patterns in language itself.',
      },
      { type: 'heading', text: 'Frequency analysis: the pattern-finder\'s trick' },
      {
        type: 'paragraph',
        text:
          'In English, letters do not appear equally often: "E" is by far the most common letter, followed by "T," "A," "O," and so on. Common letter pairs ("TH," "HE," "IN") and words ("THE," "AND") also show up constantly. If you have a reasonably long scrambled message, you can count which symbol appears most often and guess it is probably "E," then work outward from there — this technique is called frequency analysis, developed by Arab scholars in the 9th century and still a foundational idea in cryptanalysis today.',
      },
      {
        type: 'list',
        items: [
          'Caesar cipher — one of the earliest documented ciphers, broken instantly by trying all 25 shifts.',
          'Substitution cipher — a much bigger key space, but broken by frequency analysis once enough ciphertext is collected.',
          'Vigenère cipher (16th century) — used a repeating keyword to shift letters by different amounts, resisting basic frequency analysis for centuries before being broken too.',
          'Enigma machine (WWII) — a mechanical substitution cipher that changed its scrambling every keystroke, eventually broken by Allied codebreakers including Alan Turing\'s team at Bletchley Park.',
        ],
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Breaking the Enigma cipher is widely credited with shortening World War II and is considered one of the founding achievements of modern computer science — Alan Turing\'s codebreaking work directly shaped the theory of computing itself.',
      },
      { type: 'heading', text: 'The lesson that carries forward' },
      {
        type: 'paragraph',
        text:
          'Every classical cipher in this module was eventually broken, and the pattern is always the same: a cipher is only as strong as its weakest assumption. Modern encryption, which you will meet in the next module, is designed very differently — not by hiding the method, but by relying on mathematical problems believed to be genuinely hard to reverse, even if the attacker knows exactly how the system works.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'A Caesar cipher works by:',
        choices: ['Shifting letters by a fixed amount', 'Encrypting with a quantum key', 'Hashing the message', 'Compressing the text'],
        correctIndex: 0,
        explanation: 'Every letter is shifted forward (or backward) by the same fixed number of positions in the alphabet.',
      },
      {
        id: 'q2',
        prompt: 'Why is a Caesar cipher so easy to break?',
        choices: [
          'It uses an irrational key',
          'There are only 25 possible shifts to try',
          'It is written in a dead language',
          'It cannot actually be decrypted at all',
        ],
        correctIndex: 1,
        explanation: 'With only 25 possible shifts, an attacker can simply try every one.',
      },
      {
        id: 'q3',
        prompt: 'What does frequency analysis exploit to break substitution ciphers?',
        choices: [
          'The attacker already knows the key',
          'Patterns in how often letters and letter-pairs appear in a language',
          'A flaw in the paper used to write the message',
          'The length of the message always reveals the key',
        ],
        correctIndex: 1,
        explanation: 'Letters like "E" appear far more often than others in English, giving attackers a foothold even without knowing the key.',
      },
      {
        id: 'q4',
        prompt: 'Why were substitution ciphers vulnerable despite having an enormous number of possible keys (26!)?',
        choices: [
          'A huge key space alone doesn\'t prevent attacks that exploit patterns in the underlying language',
          'Computers can try all 26! keys instantly',
          'They were never actually used',
          '26! is actually a small number',
        ],
        correctIndex: 0,
        explanation: 'Security depends on more than key space size — frequency analysis sidesteps brute-force guessing entirely.',
      },
      {
        id: 'q5',
        prompt: 'What machine, broken during WWII, is considered a founding moment for modern computer science?',
        choices: ['The Vigenère wheel', 'The Enigma machine', 'The abacus', 'The telegraph'],
        correctIndex: 1,
        explanation: 'Breaking Enigma, with major contributions from Alan Turing, helped shape the theoretical foundations of computing.',
      },
    ],
  },
  {
    id: 'enc-symmetric-public-key',
    title: 'Symmetric & Public-Key Encryption',
    summary: 'Shared secret keys vs. public/private key pairs — the backbone of modern internet security.',
    estMinutes: 15,
    video: { youtubeId: 'GSIDS_lvRv4', title: 'Public Key Cryptography — Computerphile' },
    content: [
      { type: 'heading', text: 'From hiding the method to hiding the key' },
      {
        type: 'paragraph',
        text:
          'Modern cryptography follows a principle formalized by Auguste Kerckhoffs in 1883: assume your attacker knows exactly how your encryption algorithm works. Security should come entirely from a secret key, not from secrecy of the method itself. This is the opposite of classical ciphers, where "nobody knows our scrambling trick" was the whole plan.',
      },
      { type: 'heading', text: 'Symmetric encryption: one shared key' },
      {
        type: 'paragraph',
        text:
          'In symmetric encryption, the same secret key both encrypts and decrypts the message — like a single physical key that locks and unlocks the same door. Modern symmetric ciphers, such as AES (Advanced Encryption Standard), scramble data through many rounds of mathematical transformation and are extremely fast, which is why they handle the bulk of real-world encrypted traffic: files, disk encryption, video calls, and more.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'Symmetric encryption has one hard problem: both sides need the same key before they can communicate securely — but how do you safely hand over a secret key over a channel someone might be listening on? This is called the key distribution problem.',
      },
      { type: 'heading', text: 'Public-key encryption: two keys, one public' },
      {
        type: 'paragraph',
        text:
          'In 1976, Whitfield Diffie and Martin Hellman (building on ideas with Ralph Merkle) proposed a radical solution: a key pair where one key encrypts and only its mathematically-linked partner can decrypt. The encrypting key, the public key, can be shared with anyone, even published openly — only the matching private key, kept secret by its owner, can undo the encryption.',
      },
      {
        type: 'list',
        items: [
          'RSA (1977), named after Rivest, Shamir, and Adleman, relies on the fact that multiplying two large prime numbers is easy, but factoring their product back into those primes is extremely hard.',
          'To send someone a secret message, you encrypt it with their public key — only their private key can decrypt it.',
          'Public-key systems also enable digital signatures: encrypting a short hash of a message with your private key lets anyone verify, using your public key, that the message really came from you and was not altered.',
          'Public-key operations are mathematically heavier and much slower than symmetric encryption, so they are rarely used to encrypt large amounts of data directly.',
        ],
      },
      { type: 'heading', text: 'The hybrid approach: best of both worlds' },
      {
        type: 'paragraph',
        text:
          'Because public-key encryption is slow but solves the key-sharing problem, and symmetric encryption is fast but needs a shared key, real systems combine them. When you load a secure website (HTTPS), your browser and the server use public-key cryptography briefly to agree on a random, one-time symmetric key — then switch to fast symmetric encryption (like AES) for the actual data exchanged during your visit.',
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Nearly every HTTPS connection on the internet runs this hybrid handshake in the background, usually in well under a second, before your webpage even starts loading.',
      },
      { type: 'heading', text: 'Why "hard to reverse" matters' },
      {
        type: 'paragraph',
        text:
          'RSA\'s security rests entirely on factoring large numbers being computationally hard for classical computers — with keys large enough, it would take longer than the age of the universe to brute-force with today\'s hardware. That assumption has held for decades. But it comes with an asterisk: it assumes the attacker only has classical computers. The next module explores what happens to that assumption once quantum computers enter the picture.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'In symmetric encryption, how many keys are typically used?',
        choices: ['One shared key', 'Two unrelated keys', 'Three keys', 'No key at all'],
        correctIndex: 0,
        explanation: 'The same secret key is used to both encrypt and decrypt.',
      },
      {
        id: 'q2',
        prompt: 'What is the "key distribution problem" in symmetric encryption?',
        choices: [
          'Keys are too short to be secure',
          'Both parties need the same secret key, which is hard to share safely beforehand',
          'Symmetric keys expire too quickly',
          'There is no such problem',
        ],
        correctIndex: 1,
        explanation: 'Safely getting a shared secret key to both parties, without an eavesdropper intercepting it, is the core challenge symmetric encryption alone cannot solve.',
      },
      {
        id: 'q3',
        prompt: 'In public-key encryption, what can decrypt a message encrypted with someone\'s public key?',
        choices: ['Anyone\'s public key', 'Only the matching private key', 'The same public key', 'No key is needed'],
        correctIndex: 1,
        explanation: 'Only the mathematically linked private key, kept secret by its owner, can decrypt.',
      },
      {
        id: 'q4',
        prompt: 'What hard mathematical problem does RSA rely on?',
        choices: [
          'Factoring the product of two large prime numbers',
          'Solving quadratic equations',
          'Sorting large lists quickly',
          'Calculating square roots',
        ],
        correctIndex: 0,
        explanation: 'RSA\'s security rests on multiplying two large primes being easy, but factoring the result back into those primes being extremely hard classically.',
      },
      {
        id: 'q5',
        prompt: 'Why do real systems like HTTPS use a "hybrid" approach combining both types of encryption?',
        choices: [
          'Public-key crypto solves key sharing but is slow; symmetric crypto is fast but needs a shared key first',
          'It makes the website load slower on purpose',
          'Only one type of encryption is ever legally required',
          'Hybrid encryption uses no keys at all',
        ],
        correctIndex: 0,
        explanation: 'Public-key cryptography is used briefly to agree on a one-time symmetric key, then fast symmetric encryption handles the actual data.',
      },
    ],
  },
  {
    id: 'enc-hashing',
    title: 'Hashing',
    summary: 'Turning any input into a fixed-size fingerprint — one-way, deterministic, and the backbone of password storage.',
    estMinutes: 13,
    video: { youtubeId: 'b4b8ktEV4Bg', title: 'Hashing Algorithms and Security — Computerphile' },
    content: [
      { type: 'heading', text: 'A different goal than encryption' },
      {
        type: 'paragraph',
        text:
          'Everything in the last module was about making a message unreadable to everyone except the intended recipient, who can always reverse the process and get the original back. Hashing does something different: it takes an input of any length and produces a short, fixed-size "fingerprint" — and it is designed so you can never reverse it back to the original input at all.',
      },
      { type: 'heading', text: 'Three properties that define a good hash function' },
      {
        type: 'list',
        items: [
          'Deterministic — the same input always produces exactly the same output, every time, on any computer.',
          'One-way (irreversible) — given the output, there is no practical way to work backward to find an input that produces it.',
          'Avalanche effect — changing even a single character of the input produces a completely different, unrecognizable output, with no partial resemblance to the original hash.',
        ],
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'A hash function always produces output of the same fixed size no matter how long the input is — SHA-256, used below, always produces exactly 256 bits (64 hex characters), whether you hash one letter or an entire book.',
      },
      { type: 'simulation', id: 'hashing' },
      { type: 'heading', text: 'Why passwords are hashed, not encrypted' },
      {
        type: 'paragraph',
        text:
          'A well-built website never stores your actual password — it stores the hash of your password instead. When you log in, the site hashes what you typed and compares it to the stored hash. Because hashing is one-way, even if that database is ever stolen, attackers get a list of hashes, not usable passwords. In practice, sites also add a random "salt" to each password before hashing it, so that even two users with the identical password end up with completely different stored hashes.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'Hashing a password is not the same as encrypting it. Encryption is meant to be reversed by whoever holds the key; a properly hashed password is never meant to be reversed by anyone, including the website itself — which is exactly why a legitimate site can only "reset" your password, never "remind" you of it.',
      },
      { type: 'heading', text: 'Other everyday uses' },
      {
        type: 'list',
        items: [
          'Integrity checks — software downloads are often published alongside a hash (a "checksum"); after downloading, you can hash the file yourself and compare, confirming it was not corrupted or tampered with in transit.',
          'Version control systems like Git identify every commit by a hash of its contents, so even a one-character change produces a completely different commit id.',
          'Blockchains chain blocks together by including the previous block\'s hash inside the next one, making the chain\'s history tamper-evident.',
        ],
      },
      { type: 'heading', text: 'Hash collisions and the birthday problem' },
      {
        type: 'paragraph',
        text:
          'Because a hash function squeezes unlimited possible inputs into a fixed-size output, two different inputs producing the same hash — a "collision" — is mathematically guaranteed to be possible eventually. A good hash function just makes finding one deliberately, or stumbling on one by accident, astronomically unlikely. The "birthday problem" is the classic illustration: in a room of just 23 people, there is already a better-than-even chance two people share a birthday, far sooner than most people\'s intuition expects, because you are comparing every pair of people, not just one person against everyone else. The same math means collisions become practically likely far sooner than the raw output size alone might suggest — which is exactly why older hash functions like MD5 and SHA-1, once thought safe, were eventually retired after researchers found practical ways to engineer collisions.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What is the key difference between hashing and encryption?',
        choices: [
          'Hashing is meant to be irreversible; encryption is meant to be reversed with the right key',
          'They are two names for exactly the same process',
          'Hashing is always slower than encryption',
          'Encryption produces a fixed-size output; hashing does not',
        ],
        correctIndex: 0,
        explanation: 'Encryption is designed to be undone by someone holding the right key; a good hash function is designed so nobody can undo it at all.',
      },
      {
        id: 'q2',
        prompt: 'What is the "avalanche effect"?',
        choices: [
          'Hash functions get slower as the input grows',
          'Changing one character of the input completely changes the output',
          'Hashes can only be computed once per day',
          'Hash outputs grow larger with longer inputs',
        ],
        correctIndex: 1,
        explanation: 'A small input change should produce a totally different, unrecognizable hash output.',
      },
      {
        id: 'q3',
        prompt: 'Why do websites store a hash of your password instead of the password itself?',
        choices: [
          'Hashes take up less storage space',
          'So that even if the database is stolen, attackers do not get usable passwords',
          'Because hashing makes login faster',
          'It is required for the website to look professional',
        ],
        correctIndex: 1,
        explanation: 'Since hashing is one-way, a stolen database of hashes does not directly hand attackers working passwords.',
      },
      {
        id: 'q4',
        prompt: 'What is a hash "collision"?',
        choices: [
          'Two different inputs producing the same hash output',
          'A hash function crashing',
          'Two users logging in at the same time',
          'A hash that is too short to be secure',
        ],
        correctIndex: 0,
        explanation: 'A collision is when two distinct inputs happen to produce an identical hash output.',
      },
      {
        id: 'q5',
        prompt: 'What does adding a random "salt" to a password before hashing accomplish?',
        choices: [
          'It makes the hash reversible',
          'It ensures two users with the same password get different stored hashes',
          'It speeds up the hashing process',
          'It shortens the resulting hash',
        ],
        correctIndex: 1,
        explanation: 'A per-user random salt means identical passwords no longer produce identical stored hashes.',
      },
    ],
  },
  {
    id: 'enc-quantum-key-distribution',
    title: 'Quantum Key Distribution & the Quantum Threat',
    summary: 'How BB84 uses quantum physics to create eavesdropper-proof keys, and why quantum computers threaten today\'s encryption.',
    estMinutes: 16,
    video: { youtubeId: '-UrdExQW0cs', title: 'How Quantum Computers Break The Internet... Starting Now — Veritasium' },
    content: [
      { type: 'heading', text: 'Two very different quantum stories' },
      {
        type: 'paragraph',
        text:
          'Quantum physics affects cryptography in two opposite ways. On one hand, it offers a new way to securely share a secret key — quantum key distribution — that can detect eavesdroppers with physics itself, not just mathematical assumptions. On the other hand, it threatens to break the public-key encryption the whole internet currently relies on. This module covers both, and connects directly back to the Quantum Physics course.',
      },
      { type: 'heading', text: 'BB84: encoding a key in quantum states' },
      {
        type: 'paragraph',
        text:
          'BB84, proposed by Charles Bennett and Gilles Brassard in 1984, is the original quantum key distribution protocol. The sender (traditionally called Alice) encodes each bit of a potential key as the quantum state of a single photon, chosen randomly from two different measurement "bases" (think of them as two different ways of asking "what is this photon\'s value?"). The receiver (Bob) measures each photon, also choosing randomly between the same two bases.',
      },
      {
        type: 'paragraph',
        text:
          'Concretely, a "basis" here is a direction to measure a photon\'s polarization against. Try sending a photon through a filter below at different angles and see what actually happens physically — this is the real mechanism the bit-and-basis table further down is abstracting.',
      },
      { type: 'simulation', id: 'polarization' },
      {
        type: 'list',
        items: [
          'If Bob happens to measure using the same basis Alice used to encode, he gets the correct bit with certainty.',
          'If Bob guesses the wrong basis, his result is random — useless on its own, which is expected and fine.',
          'Afterward, Alice and Bob publicly compare which basis they each used for every photon (but never reveal the actual bit values) and keep only the bits where their bases matched.',
          'This shared set of matching-basis bits becomes their secret key — provided no one tampered with the photons in transit.',
        ],
      },
      { type: 'heading', text: 'Why eavesdropping gets caught' },
      {
        type: 'paragraph',
        text:
          'This is where the Measurement & Uncertainty module from the Quantum Physics course becomes directly useful: measuring a quantum system disturbs it, and you cannot measure a photon\'s state in a basis you don\'t know without a real chance of changing it. If an eavesdropper (traditionally Eve) intercepts a photon and measures it to learn the bit, she has to guess a basis too — and when she guesses wrong, her re-sent photon no longer matches what Alice originally sent.',
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Alice and Bob can detect Eve by sacrificing a small sample of their matching-basis bits and comparing them openly: if eavesdropping occurred, that sample will show an error rate higher than expected, exposing the intrusion before the real secret key is ever used.',
      },
      { type: 'simulation', id: 'bb84' },
      {
        type: 'paragraph',
        text:
          'This is a fundamentally different kind of security than RSA\'s. RSA\'s safety is a mathematical assumption that factoring is hard — one that could, in principle, turn out to be wrong, or be broken by a sufficiently powerful computer. BB84\'s safety is a direct consequence of the laws of physics: any measurement disturbs an unknown quantum state, full stop.',
      },
      { type: 'heading', text: 'The threat going the other direction: Shor\'s algorithm' },
      {
        type: 'paragraph',
        text:
          'In 1994, Peter Shor showed that a sufficiently large, reliable quantum computer could factor large numbers exponentially faster than any known classical algorithm — directly breaking the hard-problem assumption RSA depends on, and similarly undermining other widely used public-key systems based on related math problems (like elliptic-curve cryptography).',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'Today\'s quantum computers are not yet large or stable enough to run Shor\'s algorithm against real-world encryption key sizes. But because encrypted data today can be stored and decrypted later ("harvest now, decrypt later"), organizations are migrating away from vulnerable algorithms years before quantum computers are actually powerful enough to break them.',
      },
      { type: 'heading', text: 'Post-quantum cryptography' },
      {
        type: 'paragraph',
        text:
          'The response to this threat is not quantum key distribution (which needs special hardware and direct physical links) but "post-quantum cryptography": new public-key algorithms that still run on ordinary classical computers, but are built on math problems believed to resist even quantum attacks — things like structured lattice problems, which have no known fast quantum algorithm. In 2024, the U.S. National Institute of Standards and Technology (NIST) finalized the first official post-quantum cryptography standards after nearly a decade of public evaluation.',
      },
      {
        type: 'paragraph',
        text:
          'Put together: quantum physics both solves an old cryptographic problem (eavesdropper-proof key exchange, via BB84) and threatens to break current solutions (via Shor\'s algorithm) — which is exactly why the field is racing to build quantum-safe replacements before large-scale quantum computers arrive.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What makes quantum key distribution able to detect eavesdroppers?',
        choices: [
          'Measuring quantum-encoded bits disturbs them in a detectable way',
          'It uses a stronger password',
          'It uses a longer encryption key',
          'It cannot detect eavesdroppers',
        ],
        correctIndex: 0,
        explanation: 'Measuring an unknown quantum state can change it, so an eavesdropper intercepting photons leaves detectable traces.',
      },
      {
        id: 'q2',
        prompt: 'In BB84, what happens if Bob measures a photon using the wrong basis?',
        choices: [
          'He gets a correct result anyway',
          'His result is random and that bit is simply discarded later',
          'The protocol fails permanently',
          'Alice is instantly notified by faster-than-light signal',
        ],
        correctIndex: 1,
        explanation: 'A basis mismatch gives a random result; Alice and Bob later discard bits where their bases didn\'t match.',
      },
      {
        id: 'q3',
        prompt: 'How do Alice and Bob detect an eavesdropper after exchanging photons?',
        choices: [
          'They compare a small sample of matching-basis bits and check for an unexpectedly high error rate',
          'They call each other on the phone',
          'They re-send the entire key twice',
          'They can\'t — eavesdropping is undetectable',
        ],
        correctIndex: 0,
        explanation: 'An eavesdropper\'s wrong-basis guesses introduce detectable errors when a sample is compared openly.',
      },
      {
        id: 'q4',
        prompt: 'Which quantum algorithm threatens widely used public-key encryption like RSA?',
        choices: ['Grover\'s algorithm', 'Shor\'s algorithm', 'BB84', 'AES'],
        correctIndex: 1,
        explanation: 'Shor\'s algorithm can factor large numbers exponentially faster on a sufficiently powerful quantum computer, breaking RSA\'s core assumption.',
      },
      {
        id: 'q5',
        prompt: 'What is "post-quantum cryptography"?',
        choices: [
          'Cryptography that only works after a quantum computer decrypts it',
          'New algorithms that run on classical computers but resist attacks from quantum computers',
          'Another name for quantum key distribution',
          'Encryption that stops working once quantum computers exist',
        ],
        correctIndex: 1,
        explanation: 'Post-quantum cryptography runs on ordinary hardware but is built on math problems with no known fast quantum attack.',
      },
    ],
  },
];
