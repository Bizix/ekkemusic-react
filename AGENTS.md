# Ekke Music

The website of a music artist: a static React site with home, music, videos, shows, press and contact pages.

If `.agents/rules/` exists in this checkout, read every rule there that has no `paths` line before you start, and each other rule when you touch a file its `paths` match.

## Project facts

- **Stack:** React 19, React Router 7 and Vite 8, in JavaScript. Pages are in `src/components/`, styles in `src/styles/index.css`, images and videos in `public/`.
- **Commands:** install `npm ci`, run `npm run dev`, build `npm run build`, full test `npm test`, scoped test `npx vitest run <file>`. Lint, format and type check: none.
- **Branches:** `main` only, no integration branch. Work on a feature branch.
- **Deploys:** not recorded here: ask before pushing `main`.
- **Forbidden:** opening, printing or committing any `.env` file.
- **Always ask first:** site copy, contact and booking details, and the newsletter form.
- **Sensitive data:** this repository is public. Keys, tokens and newsletter subscribers' details never go into code, tests, logs, docs or commits.
- **Local app:** `http://localhost:3000`. No accounts. Check a phone width and a desktop width.
- **Docs and specs:** reference docs in `docs/`. No spec, decision or glossary folder yet.
- **Helper scripts:** none.

## Project rules

- Follow `docs/homepage-style-guide.md` for any page's look, and use the existing CSS variables.
- All visitor-facing text lives in `src/components/siteData.js`, except the title and description in `index.html`.
- `README.md` is the old Create React App text and does not describe this project; use the commands above.
