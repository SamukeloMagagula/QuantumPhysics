import type { Module } from '../types';

export const quantumPhysicsModules: Module[] = [
  {
    id: 'qp-intro',
    title: 'What Is Quantum Physics?',
    summary: 'Why the universe gets strange at the smallest scales, and why it matters to you.',
    estMinutes: 12,
    video: { youtubeId: 'SGTqT504xRY', title: 'What is Quantum Physics? — Neil deGrasse Tyson' },
    content: [
      { type: 'heading', text: 'The world you can see vs. the world underneath it' },
      {
        type: 'paragraph',
        text:
          'Everyday objects — balls, cars, planets — follow rules you already have good intuition for: a ball is in one place at a time, and if you drop it, you can predict exactly where it lands. This is "classical physics," and it works beautifully for anything big enough to see.',
      },
      {
        type: 'paragraph',
        text:
          'But zoom in far enough — down to electrons, photons, and atoms — and that intuition breaks completely. Particles can be in multiple states at once, their properties are only decided the moment you measure them, and two particles can be linked so tightly that measuring one instantly affects the other, no matter how far apart they are. This is quantum physics, and it is not a niche curiosity: it is the most thoroughly tested theory in science, and it is the actual rulebook the universe runs on at small scales.',
      },
      { type: 'heading', text: 'A short history' },
      {
        type: 'list',
        items: [
          '1900 — Max Planck proposes that energy is radiated in discrete chunks ("quanta") to explain how hot objects glow.',
          '1905 — Einstein explains the photoelectric effect by treating light itself as particles (photons), work that won him the Nobel Prize.',
          '1925–1927 — Heisenberg, Schrödinger, and Born develop the mathematics of quantum mechanics, including the uncertainty principle.',
          '1935 — Einstein, Podolsky, and Rosen describe what we now call entanglement, originally as a paradox they thought disproved the theory.',
          '1980s–today — Quantum mechanics becomes the basis for lasers, MRI machines, semiconductors, and now quantum computers and quantum-safe encryption.',
        ],
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Quantum effects are not rare or exotic — your phone, your laptop, and every LED light in your house only work because engineers used quantum mechanics to design the transistors and semiconductors inside them.',
      },
      { type: 'heading', text: 'Why this course exists' },
      {
        type: 'paragraph',
        text:
          'This course builds quantum physics up from scratch, using plain language and analogies instead of heavy mathematics. By the end, you will understand superposition, entanglement, measurement, and how these ideas power quantum computers — which sets you up perfectly for the Encryption and AI courses, where these same ideas show up again in surprising places.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What does "classical physics" describe well?',
        choices: [
          'The behavior of single electrons',
          'Everyday, human-scale objects like balls and cars',
          'Only things that glow',
          'Nothing — it has been fully replaced',
        ],
        correctIndex: 1,
        explanation: 'Classical physics remains an excellent description of large, everyday objects.',
      },
      {
        id: 'q2',
        prompt: 'Who proposed that energy comes in discrete "quanta"?',
        choices: ['Isaac Newton', 'Albert Einstein', 'Max Planck', 'Niels Bohr'],
        correctIndex: 2,
      },
      {
        id: 'q3',
        prompt: 'What did Einstein win his Nobel Prize for?',
        choices: [
          'General relativity',
          'The photoelectric effect, by treating light as particles',
          'Discovering the electron',
          'Inventing the laser',
        ],
        correctIndex: 1,
      },
      {
        id: 'q4',
        prompt: 'Which everyday technology relies directly on quantum mechanics?',
        choices: ['Bicycles', 'Transistors and semiconductors', 'Pulleys', 'Combustion engines'],
        correctIndex: 1,
      },
      {
        id: 'q5',
        prompt: 'Entanglement was first described by which group of physicists, originally as a paradox?',
        choices: ['Einstein, Podolsky, and Rosen', 'Newton and Leibniz', 'Bohr and Heisenberg', 'Curie and Rutherford'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'qp-superposition',
    title: 'Superposition & Qubits',
    summary: 'How a particle — or a quantum bit — can be in more than one state at once.',
    estMinutes: 15,
    video: { youtubeId: 'jS7vL7UYAyk', title: 'Introduction to Qubits and Superposition w/ Examples' },
    content: [
      { type: 'heading', text: 'More than one state at once' },
      {
        type: 'paragraph',
        text:
          'A regular coin, mid-flip, is still either heads or tails at every instant — you just do not know which until it lands. A quantum particle is different in a deeper way: before it is measured, it genuinely does not have a single definite value. It exists in a "superposition" of possibilities, and the act of measuring it is what forces one outcome to become real.',
      },
      {
        type: 'paragraph',
        text:
          'This is not a statement about our ignorance — experiments confirm the particle really was undecided, not secretly already one value that we just hadn\'t checked yet. That distinction is one of the strangest and best-confirmed facts in physics.',
      },
      { type: 'heading', text: 'Bits vs. qubits' },
      {
        type: 'paragraph',
        text:
          'A classical computer bit is always exactly 0 or 1. A quantum bit, or "qubit," can be in a superposition of 0 and 1 simultaneously, described by two numbers (amplitudes) that determine the probability of getting 0 or 1 when you measure it. A qubit might be built from a single photon\'s polarization, an electron\'s spin, or a tiny superconducting circuit — the physical hardware varies, but the math is the same.',
      },
      {
        type: 'list',
        items: [
          'Superposition lets a qubit represent a blend of 0 and 1 until measured.',
          'Measuring a qubit always gives a definite classical answer: 0 or 1 — never "half".',
          'The probabilities of each outcome are fixed by the qubit\'s state the instant before measurement.',
          'With n qubits in superposition, you can represent 2^n combinations simultaneously — this is the raw resource quantum computers exploit.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text:
          'A useful (imperfect) analogy: think of a qubit as a spinning coin rather than a flipped one. While spinning, it is genuinely "both" — only when it lands (is measured) does it commit to heads or tails.',
      },
      { type: 'simulation', id: 'superposition' },
      { type: 'heading', text: 'Seeing it in 3D: the Bloch sphere' },
      {
        type: 'paragraph',
        text:
          'Physicists usually picture a qubit\'s state as a point on the surface of a sphere, called the Bloch sphere — the north pole is a pure |0⟩, the south pole a pure |1⟩, and every other point is some superposition of the two. This isn\'t just a teaching trick: it reveals a real property plain probabilities hide. Two qubits can have the exact same odds of measuring 0 or 1, yet still be different quantum states — because they sit at different points around the sphere\'s equator at that same "latitude." That extra freedom is called phase, and it\'s essential to how quantum algorithms actually work.',
      },
      { type: 'simulation', id: 'bloch-sphere' },
      { type: 'heading', text: 'Why superposition alone is not magic' },
      {
        type: 'paragraph',
        text:
          'It is tempting to think superposition instantly gives you parallel computation for free. It does not — because the moment you read out a qubit, you only get one classical answer, same as a regular bit. The real power of quantum computing comes from carefully using superposition together with interference (so wrong answers cancel out) and entanglement (which you will learn next), not from superposition in isolation.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What does it mean for a qubit to be in superposition?',
        choices: [
          'It is secretly 0 or 1, we just don\'t know which yet',
          'It genuinely holds a blend of 0 and 1 until measured',
          'It is broken',
          'It is two separate qubits glued together',
        ],
        correctIndex: 1,
      },
      {
        id: 'q2',
        prompt: 'What happens when you measure a qubit?',
        choices: [
          'You get a value between 0 and 1',
          'You always get a definite 0 or 1',
          'The qubit disappears',
          'Nothing changes',
        ],
        correctIndex: 1,
      },
      {
        id: 'q3',
        prompt: 'With n qubits in superposition, how many combinations can be represented at once?',
        choices: ['n', '2n', '2^n', 'n^2'],
        correctIndex: 2,
      },
      {
        id: 'q4',
        prompt: 'Why doesn\'t superposition alone give "free" parallel computation?',
        choices: [
          'Because qubits are too expensive',
          'Because measuring still only yields one classical answer',
          'Because superposition doesn\'t really exist',
          'Because computers can\'t read qubits',
        ],
        correctIndex: 1,
      },
      {
        id: 'q5',
        prompt: 'Which of these can physically act as a qubit?',
        choices: [
          'A photon\'s polarization',
          'A sentence of text',
          'A spreadsheet cell',
          'A hard drive sector',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'qp-entanglement',
    title: 'Entanglement',
    summary: 'The spooky link between particles that makes quantum networks and cryptography possible.',
    estMinutes: 15,
    video: { youtubeId: 'WMl0Pl75pnM', title: 'There Is Something Faster Than Light — Veritasium' },
    content: [
      { type: 'heading', text: 'Linked particles, no matter the distance' },
      {
        type: 'paragraph',
        text:
          'Two particles can be prepared so that their properties are correlated in a way no classical system can replicate: measuring one instantly tells you something about the other, even if they are on opposite sides of a galaxy. Einstein famously called this "spooky action at a distance" and was uneasy about it — but decades of experiments (including the 2022 Nobel Prize in Physics) have confirmed entanglement is real.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'Entanglement does NOT let you send information faster than light. You cannot use it to transmit a message instantly — the correlation only becomes useful once both parties compare notes through an ordinary (light-speed-limited) channel.',
      },
      { type: 'heading', text: 'A simple picture' },
      {
        type: 'paragraph',
        text:
          'Imagine two gloves from the same magic pair: before you look, neither is "left" or "right" — but the instant you look at one and see it is a left glove, you know with certainty the other is a right glove, even unopened in a box on the Moon. The key quantum twist is that, unlike real gloves, the particles were not secretly left/right the whole time — the matching values are only decided at the moment of measurement, yet they always match according to the rules of their entanglement.',
      },
      { type: 'simulation', id: 'entanglement' },
      { type: 'heading', text: 'Why entanglement matters in practice' },
      {
        type: 'list',
        items: [
          'Quantum key distribution (like BB84) uses entangled or correlated particles so two parties can generate a shared secret key that is provably eavesdropper-proof.',
          'Quantum computers use entanglement between qubits to create correlations that let certain algorithms outperform classical ones.',
          'Quantum teleportation uses entanglement to transfer a quantum state between locations (not matter, and not faster than light).',
          'Entanglement is fragile — stray heat, vibration, or interaction with the environment destroys it quickly, which is why quantum computers are shielded and supercooled.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'You will see entanglement again in the Encryption course, where it underpins why quantum key distribution can detect an eavesdropper: measuring an entangled or shared-state particle disturbs it in a detectable way, which is exactly what you will explore there.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'Can entanglement be used to send information faster than light?',
        choices: ['Yes, instantly', 'No — it requires an ordinary channel to be useful', 'Only over short distances', 'Only with lasers'],
        correctIndex: 1,
      },
      {
        id: 'q2',
        prompt: 'What did Einstein call entanglement?',
        choices: ['"Spooky action at a distance"', '"The great unraveling"', '"Quantum static"', '"Hidden gloves"'],
        correctIndex: 0,
      },
      {
        id: 'q3',
        prompt: 'What makes entangled particles fragile?',
        choices: [
          'They are expensive',
          'Interaction with the environment (heat, vibration) destroys the entanglement',
          'They decay randomly over a fixed lifetime like radioactive atoms',
          'They can only be entangled once',
        ],
        correctIndex: 1,
      },
      {
        id: 'q4',
        prompt: 'Which real-world application directly relies on entanglement to detect eavesdroppers?',
        choices: ['Quantum key distribution', 'Wi-Fi routers', 'GPS', 'Bluetooth pairing'],
        correctIndex: 0,
      },
      {
        id: 'q5',
        prompt: 'In the glove analogy, what is the key quantum twist?',
        choices: [
          'The gloves were always secretly left/right',
          'The matching values are only decided at the moment of measurement',
          'There is no twist, it works exactly like real gloves',
          'Gloves cannot be entangled',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'qp-measurement',
    title: 'Measurement & Uncertainty',
    summary: 'Why looking at a quantum system changes it, and the limits on what you can know at once.',
    estMinutes: 14,
    video: { youtubeId: 'TQKELOE9eY4', title: 'What is the Heisenberg Uncertainty Principle? — TED-Ed' },
    content: [
      { type: 'heading', text: 'Measurement is not passive' },
      {
        type: 'paragraph',
        text:
          'In classical physics, measuring something — weighing an apple, timing a race — does not change the apple or the runner. In quantum physics, measurement is an active event: it forces a system out of superposition and into one definite outcome. This is sometimes called "collapse." Before measurement, asking "which value does it have?" is not just unanswered — it is not a well-defined question.',
      },
      { type: 'heading', text: 'The uncertainty principle' },
      {
        type: 'paragraph',
        text:
          'Werner Heisenberg showed that certain pairs of properties — like a particle\'s exact position and exact momentum — cannot both be known with perfect precision at the same time. This is not a flaw in our instruments; it is a fundamental property of nature. The more precisely you pin down one property, the less precisely the other can be defined.',
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'The uncertainty principle is often written as Δx · Δp ≥ ħ/2, where Δx is the uncertainty in position, Δp is the uncertainty in momentum, and ħ is the reduced Planck constant — a tiny fixed number that sets the scale at which these effects matter.',
      },
      { type: 'heading', text: 'Why this matters beyond physics class' },
      {
        type: 'list',
        items: [
          'It sets a fundamental limit on how precisely nature can be measured — not just a practical, engineering limit.',
          'It is the reason quantum encryption can detect eavesdroppers: any attempt to secretly measure a quantum-encoded message disturbs it, leaving detectable evidence.',
          'It explains why electrons don\'t spiral into an atom\'s nucleus — pinning an electron to an exact position would require unbounded momentum uncertainty.',
          'It limits how small and precise future quantum sensors and quantum computers can ultimately be.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'Put together: superposition gives particles multiple potential states, measurement forces one real outcome, and the uncertainty principle limits how much you can know simultaneously. These three ideas are the foundation everything else in quantum physics is built on.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What happens when you measure a quantum system in superposition?',
        choices: [
          'Nothing changes',
          'It collapses to one definite outcome',
          'It becomes classical forever',
          'It splits into two systems',
        ],
        correctIndex: 1,
      },
      {
        id: 'q2',
        prompt: 'The uncertainty principle says you cannot simultaneously know with perfect precision:',
        choices: [
          'The color and size of an object',
          'Certain pairs of properties, like exact position and momentum',
          'The time and date',
          'The mass and volume of any object',
        ],
        correctIndex: 1,
      },
      {
        id: 'q3',
        prompt: 'Is the uncertainty principle a limitation of our instruments or a fact about nature?',
        choices: ['A limitation of instruments we will eventually overcome', 'A fundamental fact about nature', 'A myth', 'Only applies to large objects'],
        correctIndex: 1,
      },
      {
        id: 'q4',
        prompt: 'Why can quantum encryption detect eavesdroppers?',
        choices: [
          'Eavesdroppers always leave fingerprints',
          'Measuring a quantum-encoded message disturbs it in a detectable way',
          'Quantum channels are monitored by cameras',
          'It cannot detect eavesdroppers',
        ],
        correctIndex: 1,
      },
      {
        id: 'q5',
        prompt: 'Who formulated the uncertainty principle?',
        choices: ['Niels Bohr', 'Albert Einstein', 'Werner Heisenberg', 'Max Planck'],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'qp-computing',
    title: 'Quantum Computing Basics',
    summary: 'How qubits, gates, and circuits turn quantum weirdness into a new kind of computer.',
    estMinutes: 16,
    video: { youtubeId: 'xu6OpJp62z8', title: 'Intro to Quantum Computing: The Hadamard Gate and Superposition' },
    content: [
      { type: 'heading', text: 'From bits and logic gates to qubits and quantum gates' },
      {
        type: 'paragraph',
        text:
          'Classical computers process bits using logic gates (AND, OR, NOT) wired together into circuits. Quantum computers process qubits using "quantum gates" — operations that rotate and combine qubit states, built from superposition and entanglement — wired together into quantum circuits.',
      },
      {
        type: 'list',
        items: [
          'Hadamard gate (H): takes a qubit that is definitely 0 and puts it into an even superposition of 0 and 1 — the standard way to "switch on" quantum behavior.',
          'Pauli-X gate: the quantum version of a classical NOT gate, flipping 0 and 1.',
          'CNOT gate: a two-qubit gate that entangles qubits together, flipping a target qubit only if a control qubit is 1.',
          'Measurement gate: reads a qubit out as a classical 0 or 1, collapsing its superposition.',
        ],
      },
      { type: 'heading', text: 'Why build a quantum computer at all?' },
      {
        type: 'paragraph',
        text:
          'For most everyday tasks — browsing, word processing, spreadsheets — classical computers remain faster and far cheaper. Quantum computers are not "faster classical computers"; they are a different computational model that turns out to have a decisive advantage for a narrow but important set of problems.',
      },
      {
        type: 'list',
        items: [
          'Simulating molecules and materials for drug discovery and chemistry, where classical computers struggle to track quantum interactions between many particles.',
          'Optimization problems with enormous numbers of combinations, such as logistics and scheduling.',
          'Breaking certain classical encryption schemes via Shor\'s algorithm — the reason "quantum-resistant" cryptography is being developed today (covered in the Encryption course).',
          'Search speedups over large unsorted datasets via Grover\'s algorithm.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text:
          'Quantum computers are extremely sensitive to noise — stray vibrations or heat can destroy a computation. That is why many are cooled to near absolute zero, colder than deep space, inside heavily shielded chambers.',
      },
      {
        type: 'paragraph',
        text:
          'You now have the core toolkit — superposition, entanglement, measurement, uncertainty, and gates — to understand both the promise and the limits of quantum technology. That foundation carries directly into the Encryption course, where you will see how these exact ideas make quantum-safe communication possible, and into the AI course, where you will explore where quantum computing and machine learning intersect.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What does a Hadamard gate typically do to a qubit that starts as 0?',
        choices: [
          'Flips it to 1',
          'Puts it into an even superposition of 0 and 1',
          'Deletes it',
          'Entangles it with every other qubit automatically',
        ],
        correctIndex: 1,
      },
      {
        id: 'q2',
        prompt: 'Which gate is commonly used to entangle two qubits?',
        choices: ['Pauli-X', 'Hadamard', 'CNOT', 'Measurement'],
        correctIndex: 2,
      },
      {
        id: 'q3',
        prompt: 'Are quantum computers generally faster than classical computers for everyday tasks like word processing?',
        choices: ['Yes, always', 'No — they only offer advantages for specific problem types', 'Only when overclocked', 'Yes, but only in the cloud'],
        correctIndex: 1,
      },
      {
        id: 'q4',
        prompt: 'Which algorithm threatens to break certain classical encryption schemes using a quantum computer?',
        choices: ['Grover\'s algorithm', 'Shor\'s algorithm', 'Dijkstra\'s algorithm', 'QuickSort'],
        correctIndex: 1,
      },
      {
        id: 'q5',
        prompt: 'Why are many quantum computers cooled to near absolute zero?',
        choices: [
          'To make them look impressive',
          'To reduce noise and preserve fragile quantum states',
          'Because qubits only exist when frozen',
          'To save electricity',
        ],
        correctIndex: 1,
      },
    ],
  },
];
