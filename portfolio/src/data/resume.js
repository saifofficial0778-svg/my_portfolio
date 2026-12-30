/**
 * Structured resume data — aligned with the corrected 1-page resume
 * (Backend & GenAI positioning, Dec 2026).
 * Treat this file as the single source of truth for all portfolio content.
 * Do not add metrics, features, or claims that aren't in here.
 * Backend and GenAI come first; React is a basic, supporting skill.
 */

export const profile = {
  name: 'Mohd Saif',
  roleTitle: 'Backend & GenAI Developer | Node.js, Express.js, Redis, MySQL | REST APIs, JWT/RBAC, RAG',
  location: 'Bareilly, Uttar Pradesh, India',
  phone: '+91 9027370778',
  email: 'saifofficial0778@gmail.com',
  links: {
    github: 'https://github.com/saifofficial0778-svg',
    linkedin: 'https://www.linkedin.com/in/mohd-saif-svg/',
    leetcode: 'https://leetcode.com/u/MOSAIF1',
  },
  summary:
    'Backend-first developer and MCA candidate (expected 2027) with a previous full-stack internship and hands-on experience building backend services and relational database systems with Node.js, Python and MySQL. Built a distributed rate limiter using Redis Lua scripts and automated tests, and explored agentic AI and retrieval-augmented generation (RAG). Solved 141 LeetCode problems and 20 GeeksforGeeks problems, with a strong foundation in OOP, DBMS, operating systems and computer networks. Open to remote roles across India and on-site roles in Delhi/NCR.',
}

export const skills = {
  Languages: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  Frontend: ['React.js (basic)', 'HTML5', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST API Design', 'Redis', 'Socket.IO', 'Jest', 'Supertest'],
  Databases: ['MySQL', 'MongoDB', 'Redis', 'Qdrant', 'Relational Schema Design'],
  'Authentication & Security': ['JWT', 'RBAC', 'bcrypt', 'Zod Validation'],
  'AI / Generative AI': [
    'LangChain',
    'LangGraph',
    'Agentic AI',
    'Retrieval-Augmented Generation (RAG)',
    'Embeddings',
    'LLM API Integration',
    'Prompt Engineering',
  ],
  Architecture: [
    'Controller-Service-Repository',
    'Service + Middleware',
    'Transaction Management',
    'System Design Basics',
  ],
  Tools: ['Docker', 'Git', 'GitHub', 'Postman', 'Cloudinary', 'MySQL Workbench'],
  'Core CS': [
    'Data Structures & Algorithms (141 LeetCode problems)',
    'OOP',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
  ],
}

export const experience = [
  {
    role: 'Full Stack Developer Intern — SRMS Connect',
    stack: 'Node.js, Express.js, MySQL, JWT, RBAC, Zod',
    date: 'July 2026',
    subtitle: 'Alumni & Student Networking Platform',
    points: [
      'Engineered authentication end to end — signup, login, logout and password reset — with JWT, bcrypt password hashing and Zod schema validation.',
      'Implemented Role-Based Access Control (RBAC) across Student, Alumni and Admin roles, alongside failed-login lockout logic against brute-force attempts.',
      'Designed a three-layer relational MySQL schema (Identity, Auth, Application) separating college-verified records from live application data.',
      'Structured 30+ REST endpoints in a Controller-Service-Repository architecture, keeping business logic modular and easier to extend.',
    ],
    githubUrl: 'https://github.com/saifofficial0778-svg/SRMS-Connect',
  },
]

export const projects = [
  {
    title: 'Agentic SOC Triage Console',
    context: 'Flagship Project',
    tagline:
      'An installable security console for small offices — it reads Windows and Linux logs, catches attack patterns with detection rules, and a local AI agent investigates each alert with evidence before an analyst decides.',
    stack: ['Node.js', 'Express.js', 'LangGraph', 'SQLite', 'React.js', 'Ollama (Qwen 2.5 7B)', 'Docker Compose'],
    points: [
      'Ingests and parses Windows and Linux logs into SQLite, then runs three Sigma-style detection rules — brute-force login (5 failures in a 5-minute sliding window), admin-group addition, and encoded/suspicious PowerShell commands.',
      'A LangGraph agent investigates every alert using 4 read-only tools and returns a verdict (true positive, false positive, or uncertain) with a confidence score and the exact evidence log lines behind it.',
      'The agent runs on a local Qwen 2.5 7B model, so no log data ever leaves the machine — important when the logs belong to a client office.',
      'Analysts review each case in a React console and can accept or override the agent, with every decision recorded in an audit history. Backed by 120 automated tests and packaged with Docker Compose for one-command install.',
      'Validated on a fixture of 20,000 synthetic Windows/Linux events — measured detection and AI verdict results are in the table below.',
    ],
    accuracy: {
      caption:
        'Measured on a fixture of 20,000 synthetic events: 3/3 labelled incidents detected, zero false alerts, backed by 120 automated tests. Fixture results, not real-world accuracy claims.',
      columns: ['Scenario', 'Detection', 'AI suggestion', 'Confidence', 'Seconds'],
      rows: [
        ['SSH brute force', 'Matched', 'True positive', '90%', '71.5'],
        ['Administrators group addition', 'Matched', 'Uncertain', '70%', '63.9'],
        ['Encoded PowerShell', 'Matched', 'Uncertain', '70%', '52.4'],
      ],
    },
    githubUrl: 'https://github.com/saifofficial0778-svg/soc-triage-console',
    liveUrl: null,
  },
  {
    title: 'Saqafi Academy',
    context: 'Client Project · Android App',
    tagline:
      'A digital library Android app built for a client — an Islamic scholar whose students read his books in the app, with courses organised class-wise and subject-wise.',
    stack: ['React Native', 'Expo', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'JWT'],
    points: [
      'Built end to end for the client: Google sign-in with the backend verifying the token and issuing its own JWT, and admin/reader roles enforced in the backend so readers can never reach admin actions.',
      'Books are stored privately and served through short-lived signed links, so the PDFs cannot be downloaded or shared outside the app; screenshots are blocked for readers.',
      'In-app PDF reader with pinch zoom, landscape reading, page memory, favourites and continue-reading, supporting Urdu, Arabic, English and Hindi books.',
      'The client manages everything himself from the app — uploading, editing and deleting books, and organising classes, subjects and courses for his students.',
      'Backend deployed on Render with Supabase (PostgreSQL + private storage); the app is built with Expo for Android.',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: 'Distributed Rate Limiter',
    context: 'Backend · Distributed Systems',
    tagline:
      'A Redis-backed rate-limiting service for Express APIs — five algorithms, atomic Lua checks, and configurable fail-open/fail-closed behaviour if Redis goes down.',
    stack: ['Node.js', 'Express.js', 'Redis', 'Lua', 'Jest', 'Supertest'],
    points: [
      'Implemented five rate-limiting algorithms — Fixed Window Counter, Sliding Window Log, Sliding Window Counter, Token Bucket and Leaky Bucket — behind one common Express middleware interface.',
      'Used Redis Lua scripts for atomic, concurrency-safe limit checks across Strings, Hashes and Sorted Sets, so concurrent requests cannot race past the limit.',
      'Returns HTTP 429 with standard rate-limit headers, structured as Service + Middleware so the limiting logic stays separate from HTTP handling.',
      'Configurable fail-open/fail-closed behaviour when Redis is unavailable — keep serving traffic or block it, per API — covered by 25 automated tests (Jest/Supertest) including concurrent-request scenarios.',
    ],
    githubUrl: 'https://github.com/saifofficial0778-svg/distributed-rate-limiter',
    liveUrl: null,
  },
  {
    title: 'School ERP System',
    context: 'Mini Project',
    tagline:
      'A school management platform built as my mini project, with role-scoped access and a transaction-safe fee system — fee accounts, installments, payments and receipts in MySQL.',
    stack: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'RBAC', 'React', 'Tailwind CSS'],
    points: [
      'Built REST APIs covering academic years, classes, students, teachers, attendance and fees, each secured with JWT authentication.',
      'Applied RBAC across admin, teacher and student roles so each user can only view and act on data scoped to their permissions.',
      'Engineered the fee flow — fee structure, student fee accounts, installments, payments and receipts — inside MySQL transactions, so a failure mid-payment rolls everything back instead of leaving half-written records.',
    ],
    githubUrl: 'https://github.com/saifofficial0778-svg/school-erp-system',
    liveUrl: null,
  },
  {
    title: 'Personal Notes RAG',
    context: 'Agentic AI Learning',
    tagline:
      'A retrieval-augmented generation system built while learning agentic AI, over my own Hinglish study notes — so answers come straight from what I studied instead of scrolling long AI-chat exports.',
    stack: ['Python', 'Qdrant', 'Sentence-Transformers', 'Groq LLM API'],
    // Actual pipeline, as implemented — used to render the flow diagram on this card.
    pipeline: [
      'PDF Notes',
      'Text Cleaning',
      'Markdown',
      'Chunking',
      'Embeddings',
      'Qdrant',
      'Retrieval',
      'LLM Answer',
    ],
    points: [
      'Built a RAG system that turns AI-chat PDF exports of Hinglish study notes into a searchable knowledge base, so answers come straight from my notes instead of scrolling long, filler-heavy chats.',
      'Engineered a Python pipeline (pypdf, regex) for rule-based cleaning — LLM-based cleaning altered the text, so rule-based cleaning was used instead — plus heading-aware chunking and metadata.',
      'Embedded chunks with BAAI/bge-m3 into Qdrant and grounded a Groq LLM on the top-3 matches; 5 of 6 test queries hit top-1.',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: 'AI Resume Parser & Screening Tool',
    context: 'Agentic AI Learning',
    tagline:
      'Built while learning agentic AI — turns unstructured resumes and job descriptions into structured, schema-validated data, then ranks candidates by fit instead of manual screening.',
    stack: ['Python', 'Groq LLM API', 'Pydantic'],
    points: [
      'Built an AI-powered resume parsing and screening tool that extracts structured data from unstructured resumes (PDF/DOCX) and job descriptions using a Groq-hosted LLM with Pydantic schemas for structured output.',
      'Applied prompt engineering to guide the LLM toward consistent, schema-validated extraction, then automated candidate-to-job scoring against parsed requirements to replace manual screening with a ranked fit percentage and skills-gap breakdown.',
      'Ranked and auto-shortlisted candidates by score, reducing multi-resume review to a single sorted list.',
    ],
    githubUrl: null,
    liveUrl: null,
  },
]

export const openSource = [
  {
    repo: 'onkardongare/Smart_Climate_Engine',
    pr: 'PR #74',
    url: 'https://github.com/onkardongare/Smart_Climate_Engine/pull/74',
    description:
      'Gateway startup and readiness during Redis outages — the service starts degraded-but-ready and recovers on its own when Redis returns, no restart needed (20/20 tests).',
  },
  {
    repo: 'onkardongare/Smart_Climate_Engine',
    pr: 'PR #45',
    url: 'https://github.com/onkardongare/Smart_Climate_Engine/pull/45',
    description:
      'Safe-cache fallback: when Redis is down, the API falls back to PostGIS instead of failing, with bounded timeouts so requests never hang.',
  },
  {
    repo: 'GustavoBaranda/chatflow-agent',
    pr: 'PR #325',
    url: 'https://github.com/GustavoBaranda/chatflow-agent/pull/325',
    description:
      'Clear startup error when the Telegram bot token is missing, instead of a confusing crash; shipped in release 0.5.2 with credit in the contributors table.',
  },
  {
    repo: 'Mehdi-charfi/api-shadow',
    pr: 'PR #11',
    url: 'https://github.com/Mehdi-charfi/api-shadow/pull/11',
    description:
      'Added an Express 4 vs Express 5 migration example showing what changes between the two versions.',
  },
  {
    repo: 'BinaryBaconLabs/todo-app',
    pr: 'PR #65',
    url: 'https://github.com/BinaryBaconLabs/todo-app/pull/65',
    description:
      'Fixed repeated whitespace in todo text so entries are stored cleanly.',
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'SRMS College, Bareilly',
    date: 'Expected 2027',
  },
  {
    degree: 'Bachelor of Science (B.Sc.)',
    institution: 'Mahatma Jyotiba Phule Rohilkhand University',
    date: '2024',
  },
]

export const achievements = [
  'Oracle Certified Foundations Associate — Agentic AI (Oracle University, Aug 2026).',
  'Solved 141 problems on LeetCode and 20 on GeeksforGeeks. Earned the 50+ Day LeetCode Badge in 2026.',
  'My Express 4 to 5 migration example was merged into api-shadow in PR #11. It includes a traffic generator and a replay demo.',
]
