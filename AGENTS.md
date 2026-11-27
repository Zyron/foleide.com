# foleide.com — Agent Guidelines

- **Truthfulness & Evidence:** Every competency, metric, and project claim must be backed by curated public data in `data/*.json`. Never fabricate credentials, Azure experience, or private/personal details.
- **Privacy Boundary:** `data/evidence.json` is served publicly via `/api/chat` and `/api/mcp`. Never commit private chats, health records, addresses, or confidential client documents.
- **Modern Web Standards:** Keep native `color-scheme: light dark` + `light-dark()` tokens in `app/globals.css`, semantic `<nav>` with `aria-current="page"`, and native `<details>` accordions (no headings inside `<summary>`).
- **Verification:** Always run `npx tsc --noEmit && npm run lint && npm run build` before committing or deploying.
