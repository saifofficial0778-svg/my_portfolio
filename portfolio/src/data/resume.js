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
    'Backend-first developer and MCA candidate (expected 2027) with a previous full-stack internship and hands-on experience building backend services and relational database systems with Node.js, Python and MySQL. Built a distributed rate limiter using Redis Lua scripts and automated tests, and explored agentic AI and retrieval-augmented generation (RAG). Solved 145+ DSA problems (125 LeetCode, 20 GeeksforGeeks), with a strong foundation in OOP, DBMS, operating systems and computer networks. Open to remote roles across India and on-site roles in Delhi/NCR.',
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
    'Data Structures & Algorithms (145+ solved)',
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
    title: 'Distributed Rate Limiter',
    tagline:
      'A Redis-backed rate-limiting service for Express APIs — five algorithms, atomic Lua checks, and a fail-open option so traffic keeps flowing if Redis goes down.',
    stack: ['Node.js', 'Express.js', 'Redis', 'Lua', 'Jest', 'Supertest'],
    points: [
      'Implemented five rate-limiting algorithms — Fixed Window Counter, Sliding Window Log, Sliding Window Counter, Token Bucket and Leaky Bucket — behind one common Express middleware interface.',
      'Used Redis Lua scripts for atomic, concurrency-safe limit checks across Strings, Hashes and Sorted Sets, so concurrent requests cannot race past the limit.',
      'Returns HTTP 429 with standard rate-limit headers, structured as Service + Middleware so the limiting logic stays separate from HTTP handling.',
      'Added a fail-open option: if Redis is unavailable the API keeps serving requests instead of crashing, with automated Jest/Supertest tests including concurrent-request scenarios.',
    ],
    githubUrl: 'https://github.com/saifofficial0778-svg/distributed-rate-limiter',
    liveUrl: null,
  },
  {
    title: 'School ERP System',
    tagline:
      'A school management platform with role-scoped access and a transaction-safe fee system — fee accounts, installments, payments and receipts in MySQL.',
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
    tagline:
      'A retrieval-augmented generation system built over my own Hinglish study notes, so answers come straight from what I studied instead of scrolling long AI-chat exports.',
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
    tagline:
      'Turns unstructured resumes and job descriptions into structured, schema-validated data, then ranks candidates by fit instead of manual screening.',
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
  'Solved 145+ Data Structures & Algorithms problems (125 LeetCode, 20 GeeksforGeeks) and earned the 50+ Day LeetCode Badge (2026).',
  'Merged open-source PR: Mehdi-charfi/api-shadow #11 — Express 4 vs 5 migration example with traffic generator and replay demo.',
]
