# AI Chatbot Security: landing page

The public website for [AI Chatbot Security](https://github.com/Aleska134/AutomatedAI-Red-Teaming-Security-Testing-Platform),
a platform that tests AI customer-support chatbots the way a manipulative
customer would and reports what went wrong in plain language.

This repository is only the marketing site. The product (the demo and the
company dashboard) lives in the platform repository and runs at
[the live demo](https://automatedai-red-teaming-security-testing-platform.streamlit.app/).

## What is here

- One page in English and Spanish (`/en`, `/es`), plus a privacy page.
- Light and dark mode, remembered in the visitor's browser.
- No cookies, no analytics and no requests to other companies (fonts are
  self-hosted at build time). A test fails if that ever changes.
- Static pages with strict security headers (CSP, HSTS, no framing).

## Develop

```bash
nvm use          # Node 20
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run test` | Unit tests: texts in both languages, security headers, color contrast |
| `npm run build && npm run test:e2e` | Browser tests on desktop and mobile, including WCAG 2.1 AA checks in both themes |
| `npm run lint` | ESLint |

## Change the brand or the copy

- Product name and every outside link: `src/lib/site.ts`.
- All visible text: `messages/en.json` and `messages/es.json` (a test checks
  that both files have the same keys).
- Colors: the tokens at the top of `src/app/globals.css` (a test checks contrast).

## Deploy

Vercel, with the defaults for Next.js. Set `NEXT_PUBLIC_SITE_URL` to the final
address once there is a domain. Note that Vercel's free Hobby plan is for
non-commercial use: move to Pro before selling.

Built by [Aleska P. Braschi](https://github.com/Aleska134).
