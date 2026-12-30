# Mohd Saif — Portfolio

React, Vite, Tailwind CSS, Framer Motion and Three.js.

## Local development

Run `npm ci` and `npm run dev`. For a production preview use `npm run build` followed by `npm run preview`.

## Updating the site

- Edit the public profile, projects, skills, work history and contributions in `src/data/resume.js`. The gallery and toolkit use local illustrations in `src/components/ProjectArt.jsx` and `src/components/Skills.jsx`.
- The hero switches between `src/assets/saif.webp` and `src/assets/portrait.webp`. About uses the original photograph.
- The résumé picker in `src/components/Resume.jsx` opens and downloads three PDFs in `public/`. Replace `Mohd_Saif_Resume.pdf` for the combined edition. The other files are `Mohd_Saif_AI_Resume.pdf` and `Mohd_Saif_Backend_Resume.pdf`. The old `/resume.html` path redirects to the combined edition.
- The chat UI is in `ChatWidget.jsx`, `Teddy.jsx` and `src/lib/teddy.js`. The existing chat client uses `VITE_CHAT_API_URL` at build time. The separately hosted agent and its knowledge base are independent of these PDFs.
- Fonts and their licenses are in `public/fonts/`. The theme preference is stored locally.

## Sheikhu chat history

The chat keeps the last ten completed exchanges (20 messages) in this tab's
`sessionStorage`. “Remember for 24h” moves them to `localStorage` on this browser.
Both expire 24 hours after the latest reply. An open page checks the deadline,
and a closed page drops stale data on the next visit. Turning the switch off
moves the conversation back to the current tab.

Each question can include the four most recent completed exchanges for context.
Greetings, unsent drafts and failed requests stay out of the saved conversation.
Clearing a chat cancels the pending reply and resets browser history for that chat.
It does not remove any separate server logs.

## Interaction checks

Use the project arrows or scroll the gallery, open a project, and switch to the list. Check the contribution links, the toolkit pages, the résumé links and both color themes at desktop and phone widths. With reduced motion enabled, verify the same content remains accessible.
