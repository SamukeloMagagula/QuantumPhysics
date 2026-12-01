import type { Module } from '../types';

export const aiModules: Module[] = [
  {
    id: 'ai-what-is-ai',
    title: 'What Is AI?',
    summary: 'From rule-based programs to machine learning — what "artificial intelligence" actually means.',
    estMinutes: 12,
    video: { youtubeId: 'XfbJVpXQ08c', title: 'What is AI? Simply Explained' },
    content: [
      { type: 'heading', text: 'A field, not a single technology' },
      {
        type: 'paragraph',
        text:
          '"Artificial intelligence" is an umbrella term for building systems that perform tasks we normally associate with human intelligence — recognizing images, understanding language, making decisions, playing games. It is not one algorithm; it is a decades-old field that has gone through several very different approaches.',
      },
      { type: 'heading', text: 'Two very different approaches' },
      {
        type: 'paragraph',
        text:
          'Early AI, from the 1950s through the 1980s, was mostly rule-based: programmers wrote explicit logic by hand — "if the patient has symptom X and symptom Y, suggest diagnosis Z." These "expert systems" could be impressively capable in narrow domains, but writing enough rules to cover a messy, real-world task was slow, brittle, and never seemed to finish.',
      },
      {
        type: 'paragraph',
        text:
          'Machine learning, the dominant approach today, flips this around: instead of hand-writing rules, you show a system many examples and let it find the patterns itself. A spam filter is not given a list of "spam phrases" by a programmer — it learns, from thousands of labeled emails, which patterns tend to correlate with spam.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text:
          'Machine learning is a subset of AI, not a separate field. All machine learning is AI; not all AI is machine learning (rule-based "expert systems" are AI without any learning at all).',
      },
      { type: 'heading', text: 'A short history, including the quiet years' },
      {
        type: 'list',
        items: [
          '1950 — Alan Turing proposes the "Turing Test" as a way to ask whether a machine can convincingly imitate human conversation.',
          '1956 — The term "artificial intelligence" is coined at the Dartmouth Workshop, where researchers predicted human-level AI within a generation.',
          '1970s and late 1980s–90s — Two "AI winters": periods of reduced funding and interest after early techniques failed to scale to real-world complexity.',
          '1997 — IBM\'s Deep Blue defeats world chess champion Garry Kasparov, showing narrow, rule-heavy AI could master a formally-defined game.',
          '2012 onward — Deep learning (large neural networks trained on huge datasets with powerful GPUs) starts dramatically outperforming older techniques on image recognition, and then nearly everything else.',
          '2020s — Large language models like GPT-style systems bring AI capable of fluent conversation, writing, and reasoning to hundreds of millions of everyday users.',
        ],
      },
      { type: 'heading', text: 'The three main flavors of machine learning' },
      {
        type: 'list',
        items: [
          'Supervised learning — the system learns from labeled examples (an email marked "spam" or "not spam"), and learns to predict the label for new, unseen data.',
          'Unsupervised learning — the system finds structure in unlabeled data on its own, such as grouping customers into similar segments without being told the groups in advance.',
          'Reinforcement learning — the system learns by taking actions in an environment and receiving rewards or penalties, gradually improving its strategy, the approach behind systems that mastered Go and complex video games.',
        ],
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Large language models are mostly trained with a form of supervised learning (predicting the next word in huge amounts of text), then further refined using reinforcement learning techniques to make their responses more helpful and aligned with what people actually want.',
      },
      {
        type: 'paragraph',
        text:
          'The next module goes one level deeper: how neural networks — the mathematical structure underneath nearly all modern machine learning — actually represent and learn these patterns, and how that scales all the way up to today\'s large language models.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'Machine learning systems primarily improve by:',
        choices: ['Following hand-written rules only', 'Learning patterns from data', 'Random guessing', 'Being rebuilt from scratch each time'],
        correctIndex: 1,
        explanation: 'Rather than following rules a programmer wrote by hand, machine learning systems find patterns in example data.',
      },
      {
        id: 'q2',
        prompt: 'Is machine learning a subset of AI, or a separate field?',
        choices: ['A subset of AI', 'Completely unrelated to AI', 'Older than AI', 'The same thing as a database'],
        correctIndex: 0,
        explanation: 'All machine learning is AI, but not all AI uses machine learning — early rule-based "expert systems" are AI without learning.',
      },
      {
        id: 'q3',
        prompt: 'What were the "AI winters"?',
        choices: [
          'Periods when AI research took place only in cold countries',
          'Periods of reduced funding and interest after early techniques failed to scale',
          'A technical term for training a model on winter weather data',
          'The name of a famous AI conference',
        ],
        correctIndex: 1,
        explanation: 'AI winters were real slowdowns in funding and enthusiasm after early approaches hit real-world limits.',
      },
      {
        id: 'q4',
        prompt: 'In reinforcement learning, how does a system improve?',
        choices: [
          'By memorizing labeled examples only',
          'By taking actions in an environment and learning from rewards or penalties',
          'By copying another model exactly',
          'It cannot improve once trained',
        ],
        correctIndex: 1,
        explanation: 'Reinforcement learning improves a strategy over time based on reward signals from actions taken.',
      },
      {
        id: 'q5',
        prompt: 'What event in 1997 showed narrow, rule-heavy AI could master a formally-defined game at the highest level?',
        choices: [
          'Deep Blue defeating Garry Kasparov at chess',
          'The invention of the Turing Test',
          'The Dartmouth Workshop',
          'The release of the first large language model',
        ],
        correctIndex: 0,
        explanation: 'IBM\'s Deep Blue beat world chess champion Garry Kasparov in 1997.',
      },
    ],
  },
  {
    id: 'ai-neural-networks',
    title: 'Neural Networks & How LLMs Work',
    summary: 'Layers, weights, and training — the building blocks behind modern AI, including large language models.',
    estMinutes: 16,
    video: { youtubeId: 'aircAruvnKk', title: 'But What Is a Neural Network? — 3Blue1Brown' },
    content: [
      { type: 'heading', text: 'A loose analogy to the brain' },
      {
        type: 'paragraph',
        text:
          'Artificial neural networks are loosely inspired by biological neurons, though the resemblance is more metaphor than mechanism. A network is built from layers of simple units ("neurons"). Each neuron takes in numbers from the previous layer, multiplies each by a "weight," adds them up, and passes the result through a simple nonlinear function before sending it to the next layer.',
      },
      {
        type: 'list',
        items: [
          'Input layer — receives the raw data, such as the pixel values of an image or numeric codes for words in a sentence.',
          'Hidden layers — one or more layers in between, where the network builds up increasingly abstract representations (edges, then shapes, then objects, for images).',
          'Output layer — produces the final answer, such as a probability for each possible category.',
          'Weights — the adjustable numbers that determine how strongly each connection influences the next layer; these are what training actually changes.',
        ],
      },
      { type: 'simulation', id: 'neural-net' },
      { type: 'heading', text: 'How training actually works' },
      {
        type: 'paragraph',
        text:
          'A freshly created network starts with random weights and produces useless output. Training is the process of nudging those weights toward values that make the network\'s predictions better. Each training example produces a "loss" — a number measuring how wrong the prediction was. A technique called backpropagation efficiently calculates how much each individual weight contributed to that error, and gradient descent then nudges every weight slightly in the direction that would have reduced the error.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text:
          'Think of gradient descent like finding the bottom of a foggy valley by feeling which way is downhill under your feet and taking a small step that direction — repeated millions or billions of times across every weight in the network.',
      },
      {
        type: 'paragraph',
        text:
          'Repeat this process over huge numbers of examples, and the weights gradually settle into values that capture real patterns in the training data — enough, in modern systems, to recognize faces, translate languages, or write working code.',
      },
      { type: 'heading', text: 'From neural networks to transformers' },
      {
        type: 'paragraph',
        text:
          'Large language models (LLMs) are built on a specific neural network architecture called the transformer, introduced in 2017. Its key innovation is "attention" — a mechanism that lets the model weigh how much every word in a passage should influence the interpretation of every other word, regardless of how far apart they are in the text. This solved a major weakness of earlier architectures, which struggled to track relationships between distant words.',
      },
      {
        type: 'list',
        items: [
          'Text is first broken into "tokens" — roughly word-sized chunks — and converted into numbers the network can process.',
          'The transformer processes the whole sequence of tokens at once, using attention to figure out which earlier tokens matter most for predicting what comes next.',
          'At its core, the model is trained to do one simple thing extremely well: predict the next token, given everything before it.',
          'Generating a response means repeatedly predicting one token at a time, feeding each new token back in as part of the input for the next prediction.',
        ],
      },
      {
        type: 'callout',
        variant: 'fact',
        text:
          'Modern large language models have hundreds of billions of adjustable weights, trained on text scraped from a significant fraction of the readable internet, books, and code — which is why they capture such a broad range of knowledge and writing styles.',
      },
      {
        type: 'paragraph',
        text:
          'It can feel surprising that "just predict the next word, repeatedly" produces something that seems to reason and hold conversations — but at large enough scale, with enough data and the right training process, that simple objective turns out to require the model to build genuinely useful internal representations of grammar, facts, and even some forms of reasoning.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'A neural network is trained by:',
        choices: ['Adjusting weights to reduce error', 'Randomly deleting layers', 'Increasing the screen resolution', 'Manually writing every rule'],
        correctIndex: 0,
        explanation: 'Training nudges the network\'s weights so its predictions get progressively less wrong.',
      },
      {
        id: 'q2',
        prompt: 'What does backpropagation calculate?',
        choices: [
          'How much each weight contributed to the prediction error',
          'The exact number of neurons needed',
          'The price of training hardware',
          'Whether the dataset is labeled',
        ],
        correctIndex: 0,
        explanation: 'Backpropagation efficiently computes each weight\'s contribution to the overall error so it can be adjusted.',
      },
      {
        id: 'q3',
        prompt: 'What is the key innovation of the transformer architecture behind modern LLMs?',
        choices: [
          'Attention, which weighs how much every word should influence every other word',
          'Using only one layer',
          'Removing all numbers from the input',
          'Training exclusively on images',
        ],
        correctIndex: 0,
        explanation: 'Attention lets the model relate distant words to each other directly, which earlier architectures struggled with.',
      },
      {
        id: 'q4',
        prompt: 'At a basic level, how does a large language model generate text?',
        choices: [
          'By predicting the next most likely token repeatedly',
          'By looking up answers in a fixed database',
          'By randomly selecting words',
          'By copying text verbatim from one source',
        ],
        correctIndex: 0,
        explanation: 'The model repeatedly predicts the next token and feeds it back in as input for the following prediction.',
      },
      {
        id: 'q5',
        prompt: 'Text is converted into model-friendly numeric chunks called:',
        choices: ['Pixels', 'Tokens', 'Weights', 'Gradients'],
        correctIndex: 1,
        explanation: 'Tokens are the roughly word-sized units text is broken into before being converted into numbers.',
      },
    ],
  },
  {
    id: 'ai-quantum-and-ai',
    title: 'Where AI Meets Quantum Computing',
    summary: 'Quantum machine learning, and why quantum computers could eventually accelerate certain AI workloads.',
    estMinutes: 13,
    video: { youtubeId: 'jOwAQY3Sk3Q', title: 'Quantum Machine Learning Explained' },
    content: [
      { type: 'heading', text: 'Two fields colliding on purpose' },
      {
        type: 'paragraph',
        text:
          'Quantum computing and AI developed mostly independently, but researchers have spent the last decade actively exploring where they might reinforce each other. This module connects ideas from all three courses: the qubits and gates from Quantum Physics, the key exchange and threat models from Encryption, and the neural networks from this course.',
      },
      { type: 'heading', text: 'What is "quantum machine learning"?' },
      {
        type: 'paragraph',
        text:
          'Quantum machine learning (QML) is an umbrella term for approaches that use quantum circuits as part of a machine learning model, instead of (or alongside) classical neural network layers. A common design is the variational quantum circuit: a quantum circuit with adjustable parameters, somewhat like the weights of a neural network, that get tuned using a classical optimization loop running on an ordinary computer.',
      },
      {
        type: 'list',
        items: [
          'Hybrid quantum-classical models — a quantum circuit handles one part of the computation (often exploiting superposition over many combinations), while a classical computer handles training and everything else.',
          'Quantum data encoding — some proposals aim to represent complex data, like molecular structures, more naturally as quantum states than as classical numbers.',
          'Quantum kernel methods — using quantum circuits to measure similarity between data points in ways that might be hard to replicate classically for certain structured problems.',
        ],
      },
      { type: 'heading', text: 'Why today\'s quantum computers are not an AI upgrade yet' },
      {
        type: 'paragraph',
        text:
          'Current quantum computers are described as NISQ-era devices — "Noisy Intermediate-Scale Quantum" — meaning they have a limited number of qubits and are highly sensitive to noise and errors, exactly as the Quantum Computing Basics module in the Quantum Physics course explained. Training a modern large language model already requires enormous classical computing clusters running for weeks; today\'s quantum hardware cannot yet run anything close to that scale reliably.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text:
          'Quantum machine learning is an active, promising research area, but today\'s quantum computers are not yet powerful or reliable enough to outperform classical AI hardware on most real tasks. Treat strong claims of "quantum AI breakthroughs" in the news with healthy skepticism unless they specify exactly what was measured and compared.',
      },
      { type: 'heading', text: 'Where real advantage might eventually show up' },
      {
        type: 'list',
        items: [
          'Simulating quantum chemistry and materials, feeding better training data to classical AI models used for drug and materials discovery.',
          'Solving specific optimization subproblems that appear inside larger classical AI training pipelines.',
          'Pattern recognition in data that is naturally quantum in origin, such as certain physics or chemistry datasets, where quantum models may have a more natural fit.',
        ],
      },
      { type: 'heading', text: 'The security angle: closing the loop' },
      {
        type: 'paragraph',
        text:
          'There\'s also a less obvious connection back to the Encryption course: AI systems themselves need to be protected with encryption, and as quantum computers mature, the same post-quantum cryptography being developed to protect ordinary communications will also need to protect the training data, model weights, and infrastructure behind valuable AI systems. The three subjects in this platform — quantum physics, encryption, and AI — are not three unrelated topics; they are increasingly one connected frontier of technology.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What is "quantum machine learning"?',
        choices: [
          'Using quantum circuits as part of machine learning models',
          'Running any AI model on a laptop',
          'A marketing term with no real research behind it',
          'Training AI models faster using more RAM',
        ],
        correctIndex: 0,
        explanation: 'QML covers genuine research approaches that incorporate quantum circuits into machine learning, often in hybrid quantum-classical setups.',
      },
      {
        id: 'q2',
        prompt: 'Do today\'s quantum computers already outperform classical hardware for most AI tasks?',
        choices: ['Yes, for every task', 'No, not yet for most real tasks', 'Only for image generation', 'Only on weekends'],
        correctIndex: 1,
        explanation: 'Current NISQ-era quantum hardware is too limited and noisy to outperform classical AI hardware on most real-world tasks.',
      },
      {
        id: 'q3',
        prompt: 'What does "NISQ" describe?',
        choices: [
          'A programming language for quantum computers',
          'Noisy Intermediate-Scale Quantum devices — today\'s limited, error-prone quantum computers',
          'A type of neural network',
          'A quantum encryption standard',
        ],
        correctIndex: 1,
        explanation: 'NISQ describes the current generation of quantum hardware: limited qubit counts and significant noise/error rates.',
      },
      {
        id: 'q4',
        prompt: 'In a variational quantum circuit, what tunes the circuit\'s adjustable parameters?',
        choices: [
          'A classical optimization loop running on an ordinary computer',
          'Random chance with no feedback',
          'Manual rewiring of the quantum hardware each time',
          'The parameters never change',
        ],
        correctIndex: 0,
        explanation: 'Variational quantum circuits are typically hybrid: a classical optimizer adjusts parameters based on the circuit\'s output.',
      },
      {
        id: 'q5',
        prompt: 'How does post-quantum cryptography (from the Encryption course) relate to AI?',
        choices: [
          'It is completely unrelated to AI',
          'It will also be needed to protect valuable AI training data, model weights, and infrastructure as quantum computers mature',
          'It replaces neural networks entirely',
          'It only applies to quantum computers, never classical AI systems',
        ],
        correctIndex: 1,
        explanation: 'As quantum computers advance, the AI systems and infrastructure built on classical cryptography will need the same quantum-safe protections.',
      },
    ],
  },
];
