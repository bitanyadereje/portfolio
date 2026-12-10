// All personal content lives in this file, taken from the résumé. Edit freely.
import portrait from '../assets/portrait.webp'

export const profile = {
  firstName: 'Bitanya',
  lastName: 'Dereje',
  name: 'Bitanya Dereje',
  initials: 'BD',
  role: 'Backend & AI Engineer',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Open to opportunities', // the status badge in the hero; set to '' to hide it
  portrait, // shown in the About section; set to '' to hide it
  bio: 'Backend and AI engineer working across server-side systems, data pipelines and practical AI.',
  intro:
    'I design end-to-end data ingestion systems, manage relational and vector databases, and build safe, practical AI integrations. I like working from first principles, especially on problems that are fast-moving and not yet well defined.',
  about: [
    'I am a backend and AI engineer with a foundation in systems architecture, server-side development and data engineering. Most of what I build starts with messy, real-world data and ends as something structured, searchable and useful.',
    'I care about structural alignment and equitable digital development: building systems that are grounded, honest about their limits and safe to put in front of people.',
  ],
  facts: [
    { label: 'Based', value: 'Addis Ababa, Ethiopia' },
    { label: 'Currently', value: 'Final-year (5th year) Software Engineering student' },
    { label: 'Studying', value: 'BITS College' },
    { label: 'Trained', value: 'Kifiya AI Mastery, 10 Academy (with distinction)' },
  ],
  stats: [
    { value: 4700, suffix: '+', label: 'Text chunks indexed in a vector store' },
    { value: 900, suffix: 'k', label: 'Characters in one RAG corpus' },
    { value: 4, suffix: '', label: 'LLM providers in one fallback chain' },
  ],
  ticker: [
    'Backend systems',
    'Data pipelines',
    'Retrieval-augmented generation',
    'Vector search',
    'PostgreSQL',
    'FastAPI',
    'Node.js',
    'TypeScript',
    'LLM integrations',
    'Safe AI',
  ],
  email: 'bithanyaa.dereje@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/bitanyadereje' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bitanyadereje' },
    { label: 'Telegram', href: 'https://t.me/Bithaniyaa' },
  ],
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'path', label: 'Path' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

/** "What I work on": the expandable list in About. */
export const focusAreas = [
  {
    title: 'Backend & APIs',
    text: 'Modular REST APIs in Node.js/TypeScript and FastAPI, with JWT authentication, hashed passwords and validated input at every boundary.',
    tags: ['Node.js', 'TypeScript', 'FastAPI', 'JWT', 'Zod'],
  },
  {
    title: 'Data engineering',
    text: 'Scraping and ingestion pipelines that turn unstructured feeds into clean, indexed PostgreSQL tables, on a schedule and at volume.',
    tags: ['PostgreSQL', 'Cron jobs', 'Scraping', 'Schema design'],
  },
  {
    title: 'Applied AI & RAG',
    text: 'Retrieval-augmented generation end to end: extraction, semantic chunking, embeddings, vector storage, and LLM fallback chains that stay up when providers do not.',
    tags: ['LlamaIndex', 'FastEmbed', 'Pinecone', 'Groq', 'Gemini'],
  },
  {
    title: 'Safe & grounded AI',
    text: 'Grounding answers in retrieved sources, extracting citations programmatically, and researching the risks of deploying unaligned language models.',
    tags: ['Alignment', 'Citations', 'Evaluation'],
  },
  {
    title: 'Architecture',
    text: 'Weighing monolith against microservices, writing architecture documents, and defending structural decisions in front of engineering panels.',
    tags: ['Microservices', 'Monoliths', 'Docs'],
  },
]

export type Category = 'backend' | 'ai' | 'data'
export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI & RAG' },
  { id: 'data', label: 'Data' },
]

export type Project = {
  slug: string
  title: string
  tagline: string
  role: string
  date: string
  summary: string
  flow: string[] // the pipeline drawn on the card
  highlights: string[]
  stack: string[]
  categories: Category[]
  code: string // TODO(you): repository URL, if public
  live: string // TODO(you): live URL, if any
}

export const projects: Project[] = [
  {
    slug: 'logic-police',
    title: 'Logic Police',
    tagline: 'Argument validator',
    role: 'Backend Data Engineer',
    date: 'Sep 2026',
    summary:
      'Extracts premises and conclusions from any text or article, then checks whether the argument is deductively valid using symbolic logic.',
    flow: ['Text or URL', 'Premises', 'Propositional logic', 'SymPy check'],
    highlights: [
      'Built a heuristic NLP pipeline (sentence splitting, keyword scoring, fluff filtering) that outperforms standard regex-based approaches.',
      'Translated English statements into propositional logic and used SymPy to test deductive validity by searching for counterexamples.',
      'Added keyword-based detection of common informal fallacies, and URL analysis via newspaper3k to fetch full articles.',
    ],
    stack: ['Python', 'FastAPI', 'SymPy', 'NLTK', 'newspaper3k'],
    categories: ['backend', 'ai'],
    code: 'https://github.com/bitanyadereje/logic_police',
    live: '',
  },
  {
    slug: 'fairfind',
    title: 'FairFind',
    tagline: 'AI marketplace aggregator',
    role: 'Lead Developer',
    date: 'Aug 2026',
    summary:
      'Scrapes public Telegram marketplaces, pulls structured products out of unstructured Amharic and English posts, and scores how fair each price is.',
    flow: ['Telegram feeds', 'LLM extraction', 'PostgreSQL', 'Fairness score'],
    highlights: [
      'Architected an end-to-end backend that extracts structured product data from unstructured Amharic/English text using an LLM pipeline.',
      'Built a modular REST API in Node.js/TypeScript with JWT authentication, bcrypt password hashing and Zod input validation.',
      'Calculates statistical price fairness scores against 30-day historical data.',
      'Designed a PostgreSQL schema for raw feeds, structured products and price history, with indexed queries and scheduled cron ingestion.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'JWT', 'Zod', 'LLM'],
    categories: ['backend', 'ai', 'data'],
    code: 'https://github.com/bitanyadereje/FairFind',
    live: 'https://fairfind-6zc0.onrender.com/',
  },
  {
    slug: 'hesychia',
    title: 'Hesychia',
    tagline: 'Patristic study assistant',
    role: 'Full-Stack RAG Engineer',
    date: 'Jul – Aug 2026',
    summary:
      'A retrieval-augmented study assistant that finds relevant passages in a 900k-character historical corpus and answers with citations.',
    flow: ['PDF text', 'Semantic chunks', 'FastEmbed', 'Pinecone', 'Cited answer'],
    highlights: [
      'Designed the data pipeline: PDF text extraction, semantic chunking, FastEmbed embeddings and Pinecone storage for 4,700+ indexed chunks.',
      'Implemented a multi-provider LLM fallback chain (Groq → Gemini → Mistral → Hugging Face) to handle rate limits and model deprecations.',
      'Reduced hallucinations by grounding every response in retrieved passages and extracting citations programmatically.',
    ],
    stack: ['Python', 'FastEmbed', 'Pinecone', 'Groq', 'Gemini', 'Mistral'],
    categories: ['ai', 'data'],
    code: 'https://github.com/bitanyadereje/Hesychia',
    live: 'https://hesychia.vercel.app/',
  },
  {
    slug: 'fraud-detection',
    title: 'Fraud Detection',
    tagline: 'Explainable fraud classifier',
    role: 'Machine Learning', // TODO(you): your title on this project, if you prefer one
    date: 'Jun 2026',
    summary:
      'Flags fraudulent e-commerce transactions with an XGBoost model trained on engineered behavioral features, and explains each decision with SHAP.',
    flow: ['Transactions', 'IP to country', 'Features', 'XGBoost', 'SHAP'],
    highlights: [
      'Cleaned and explored two imbalanced datasets: e-commerce transactions (9.5% fraud) and credit card transactions (0.17% fraud).',
      'Enriched transactions with a country by mapping IP addresses onto IP ranges, and engineered behavioral features such as time since signup, users per device and transactions per IP.',
      'Trained a logistic regression baseline and a class-weighted XGBoost model; XGBoost reached 0.72 AUC-PR on held-out data (0.70 ± 0.004 in 5-fold stratified cross-validation).',
      'Explained the model with SHAP: users per device, time since signup and transactions per IP were the strongest fraud signals, with true and false positives and false negatives analyzed case by case.',
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP'],
    categories: ['ai', 'data'],
    code: 'https://github.com/bitanyadereje/fraud-detection',
    live: '',
  },
  {
    slug: 'medical-warehouse',
    title: 'Medical Warehouse System',
    tagline: '10 Academy team project',
    role: 'Backend & Strategy Coordinator',
    date: 'May 2026',
    summary:
      'Backend services and data infrastructure for a medical warehouse platform, built by a cross-functional team on a simulated startup timeline.',
    flow: ['Inventory records', 'Validation', 'Storage', 'Architecture review'],
    highlights: [
      'Engineered high-concurrency ingestion to process, validate and store large-scale inventory records.',
      'Contributed to architecture reviews weighing monolithic against microservice designs for warehouse data flow and resilience.',
      'Wrote the architecture alignment documentation and defended structural decisions before internal panels.',
    ],
    stack: ['Backend services', 'Data ingestion', 'Microservices'],
    categories: ['backend', 'data'],
    code: 'https://github.com/bitanyadereje/medical_warehouse',
    live: '',
  },
]

/** The "Path" timeline, newest first. */
export const path = [
  {
    period: 'Jul — Sep 2026',
    type: 'Work',
    title: 'Software Engineering Intern',
    org: 'Custor Computing PLC & Civil Service Commission',
    points: ['Learned the fundamentals of .NET.', 'Worked on a world cities mapping project.'],
    tags: ['.NET'],
  },
  {
    period: 'Aug 2026',
    type: 'Training',
    title: 'Kifiya AI Mastery Training Program',
    org: '10 Academy & Kifiya Financial Technology · SAFEE KAIM women-only cohort',
    points: [
      'Completed with distinction: a 3-month intensive of 12 weeks of project-based training.',
      "Covered machine learning engineering, data engineering and financial analysis for Ethiopia's fintech sector.",
      'Practised pipeline stress-testing, exploratory modelling and defending architecture before engineering juries.',
    ],
    tags: ['With distinction', 'ML engineering', 'Data engineering', 'Fintech'],
  },
  {
    period: 'Jul 2026',
    type: 'Research',
    title: 'Systematic Literature Review: LLM Alignment Risks',
    org: 'Independent research',
    points: [
      'Analyzed the algorithmic drivers of model behavior and the risks of deploying unaligned large language models.',
      'Evaluated leading methods for ethical, safe and robust AI in user-facing applications.',
    ],
    tags: ['AI safety', 'Alignment'],
  },
  {
    period: 'Jun 2025',
    type: 'Work',
    title: 'Flutter Developer Intern',
    org: 'Brana Software Solution',
    points: [
      'Built responsive cross-platform mobile clients in Dart and Flutter, integrated with complex backend APIs.',
      'Worked on client-side state optimization and architectural decoupling to keep the UI thread fast.',
    ],
    tags: ['Flutter', 'Dart'],
  },
  {
    period: '2022 — Now',
    type: 'Education',
    title: 'Software Engineering',
    org: 'BITS College',
    points: ['Final-year (5th year) undergraduate in software engineering.'],
    tags: ['Degree', 'Final year'],
  },
]

/** The "Stack" section, grouped as on the résumé. */
export const stack = [
  { group: 'Languages', note: 'What I write in.', items: ['Python', 'TypeScript', 'JavaScript', 'Dart'] },
  {
    group: 'Frameworks',
    note: 'Server, web and mobile.',
    items: ['Node.js', 'FastAPI', 'Express.js', 'NestJS', '.NET', 'Angular', 'React', 'Astro', 'Flutter'],
  },
  {
    group: 'AI, NLP & Data',
    note: 'Models, retrieval and analysis.',
    items: ['LlamaIndex', 'PyTorch', 'scikit-learn', 'XGBoost', 'SHAP', 'NumPy', 'Pandas', 'NLTK', 'SymPy', 'FastEmbed', 'Groq', 'Gemini', 'Mistral', 'Hugging Face'],
  },
  {
    group: 'Databases',
    note: 'Relational and vector storage.',
    items: ['PostgreSQL', 'Pinecone', 'SQLite', 'Schema design'],
  },
  {
    group: 'Tools & Architecture',
    note: 'Shipping and structuring systems.',
    items: ['REST APIs', 'Git & GitHub', 'Docker', 'JWT auth', 'Zod', 'Render', 'Vercel', 'Microservices', 'Data ingestion'],
  },
]
