@AGENTS.md

# Rules for this repo

- Marketing site only. Product facts must match the platform repo; do not claim features it does not have.
- Every visible string goes in `messages/en.json` and `messages/es.json`.
- No cookies, analytics or third-party requests (tests/e2e/landing.spec.ts enforces it).
- Brand name and outside URLs only in `src/lib/site.ts`.
- Before finishing: `npm run lint && npm test && npm run build && npm run test:e2e`.
