# Mohd Saif — Portfolio

Personal portfolio of Mohd Saif, Backend & GenAI developer.
React + Vite + Tailwind CSS + Framer Motion + Lucide React.

Positioning: backend and GenAI first (Node.js, Express.js, Redis, MySQL,
JWT/RBAC, RAG). React is a basic, supporting skill.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Chatbot

The chat widget talks to a separate backend service — this repo only sends
the visitor's question and streams the reply. The backend URL comes from the
`VITE_CHAT_API_URL` environment variable (see `.env`). The chatbot's resume
knowledge lives with that backend, so when the resume changes, update it
there as well as in `src/data/resume.js` and `public/resume.html`.

## Project structure

```
public/
  favicon.svg
  resume.html            # printable resume (Download Resume button, save as PDF)
src/
  assets/
    profile.jpeg         # photo used in the hero
  components/
    ui/
      Button.jsx         # primary / secondary / ghost variants
      Container.jsx      # max-width shell wrapper
      Section.jsx        # section spacing + id anchor
    icons/
      LeetCodeIcon.jsx   # custom icon (not in lucide-react)
    Navbar.jsx           # smooth-scroll nav, mobile menu, scroll-spy
    Hero.jsx             # headline, photo, CTAs, social links
    About.jsx            # intro copy + quick-facts card
    Skills.jsx           # categorized skill cards (backend & GenAI first)
    Experience.jsx       # SRMS Connect internship card
    Projects.jsx         # project grid (renders ProjectCard)
    ProjectCard.jsx      # expandable card, optional pipeline diagram
    Education.jsx        # education + certifications/achievements
    Contact.jsx          # contact links + mailto-backed form
    Footer.jsx
    ChatWidget.jsx       # AI chatbot UI (backend is a separate service)
    ThemeToggle.jsx
  context/
    ThemeContext.jsx     # light/dark toggle, persisted in localStorage
  data/
    resume.js            # structured resume content (source of truth)
  lib/
    chatApi.js           # streaming client for the chatbot backend
    motion.js            # shared stagger/fade-up animation variants
  index.css              # design tokens + reusable classes
  App.jsx
  main.jsx
```

## Sections

- Navbar (Home, About, Skills, Experience, Projects, Education, Contact)
- Hero (Backend & GenAI headline, photo, View Projects / Download Resume /
  Contact Me, social links)
- About (backend-first intro + quick facts)
- Skills (backend & GenAI first, frontend last as a supporting skill)
- Experience (SRMS Connect internship, with GitHub link)
- Projects (Distributed Rate Limiter, School ERP, Personal Notes RAG,
  AI Resume Parser — GitHub buttons appear where a public repo exists)
- Education (MCA, B.Sc.) and certifications/achievements
  (Oracle Agentic AI, 145+ DSA, merged open-source PR)
- Contact (direct links + a form that honestly opens the visitor's email
  app; nothing is submitted to a server)
- AI chatbot widget (separate backend, see above)

## Updating content

Edit `src/data/resume.js` — it is the single source of truth for profile,
skills, experience, projects, education and achievements. Keep
`public/resume.html` and the chatbot backend's resume knowledge in sync.
Do not add metrics, deployments or features that are not real.
