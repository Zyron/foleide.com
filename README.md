# foleide.com

Personal AI Engineering, Software Architecture, and Entrepreneurship portfolio for **Lars Rune Føleide**.

## Routes
- `/` — Executive positioning, metrics, featured systems, and differentiation pillars
- `/ai` — 7-domain AI Competency Framework mapped to shipped project evidence
- `/projects` & `/projects/[slug]` — Standardized 10-section technical case studies
- `/experience` — Founding, technical leadership, research, and commercial timeline
- `/education` — 7 Master's degrees, 2 Bachelor's degrees, BI PhD coursework, UC Berkeley & Boston University
- `/cv` — Interactive CV with 3 role variants (`AI Engineer`, `AI Solutions Architect`, `AI Engineering Lead`) + Print/Save ATS PDF
- `/chat` — **Foleide AI**: evidence-grounded Knowledge Assistant + Job Fit Analyzer
- `/contact` — Direct contact & January 2027 availability
- `/api/chat` — Evidence-grounded Q&A and Job Fit Analyzer API
- `/api/mcp` — Public read-only MCP JSON-RPC 2.0 endpoint

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Deployment
```bash
npx tsc --noEmit && npm run lint && npm run build
```
See `docs/DEPLOYMENT_VERCEL_DYNADOT.md` for Vercel + Dynadot DNS setup.
