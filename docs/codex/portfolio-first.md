# Portfolio first · Codex entry point

Work only on feature/ai-portfolio in this repository. Execute the first unfinished F milestone, verify and stop. This plan is self-contained. The separate Agentration service owns reasoning, evidence selection and all tool execution. Do not implement another engine or require access to its repository.

## F1 · A visitor can explore a real use case today
- Check git status, branch, diff, project instructions and docs/PORTFOLIO_STATUS.md if present. Inspect package.json, src/App.jsx, src/Portfolio.jsx, translations and existing navigation, contact and motion utilities. Keep React/Vite, current visual identity, EN/TR, both CVs, invitation controls, smooth navigation, existing projects and contact links. No redesign of unrelated sections.
- Lead with Hessam Mamagani and the practical problems he solves in enterprise software, automation and AI. Give visitors direct routes to evidence and contact. Add a configurable, accessible assistant panel with clear AI disclosure. Offer recruiter, business problem and project entry points plus free text. Prefer concise visual evidence cards and user-triggered actions. Support keyboard, focus return, reduced motion and small screens.
- Implement a typed or JSDoc-typed turn adapter and a development-only fixture using the exact contract below. Demonstrate the ERP example, labeled Sample interaction. Never fake a model response to free text. Unknown inputs explain preview limits. Keep the fixture out of production builds. Default production to the ordinary portfolio with working contact and project links when no service is configured.
- Reserve an optional film slot. Hide it until a public asset is explicitly approved. No placeholder links, private film, employer-specific story, new metrics or fabricated capabilities. No automatic playback.
- Run npm run build and check the preview at 390 and 1440 px, keyboard, EN/TR, project and contact navigation, both CV links, unavailable media and no-backend fallback. Record actual evidence.

## F2 · Connect the local guest endpoint
- Use a documented public backend base URL via Vite configuration, never keys. Implement fetch with AbortController, retry with same UUID, stale response rejection, schema validation, safe text rendering, localized loading/errors and clear scripted vs live labels. Add FA/RTL for the assistant. Keep inputs in memory only, advise visitors to remove private data. No analytics payloads or message persistence.
- Test evidence cards, receipt, local editable draft, invalid actions, disabled endpoint, timeout, 429 and reset. No automatic email, booking, upload or other external action. Show only configured resources from the local allowlist. Respect showcase access rules.
- Exercise the client against the actual local Agentration endpoint when available. Otherwise record integration as blocked with the exact expected URL and origin. Never silently substitute fixtures. Verify build and mobile/desktop behavior again.

## Handoff
Record milestone, changed paths, checks, blockers, local launch, next action and contract version in docs/PORTFOLIO_STATUS.md. No personal data, logs, tokens or screenshots in Git. Preserve other edits. Local commits only if permitted. No push, deploy, branch merge, new paid service, model calls or changes to production. Resume from ledger and diff. Keep handoff under 150 words.

## Guest contract v1

Freeze this block across both repositories. Additive optional fields only. Keep a matching copy of this example as a test fixture. The browser sends JSON to POST /api/portfolio/v1/turn on the configured backend. No authentication secrets in the browser. Start with a stateless request, no cookies, no session history or uploads. Each request stands alone. Generate a fresh UUID per turn, reuse on retry. Timeout 20 seconds. No automatic retry.

```json
{
  "requestId": "688986be-012e-4fcc-988e-b86ccc3f3324",
  "locale": "en",
  "message": "Can you help with inconsistent ERP orders?"
}
```

```json
{
  "requestId": "688986be-012e-4fcc-988e-b86ccc3f3324",
  "mode": "scripted",
  "answer": "Check whether the order used the latest approved quote. Compare the revision identifiers before changing the automation.",
  "evidence": [{"id":"workflow-demo","label":"Illustrative order workflow"}],
  "actions": [{"type":"show","id":"projects"},{"type":"draft","id":"contact"}],
  "receipt": {"tools":["lookup_evidence"],"verified":true}
}
```

Locale en | tr | fa. Message 1–3000 Unicode characters after trimming, max body 16 KiB. All response fields required. Empty arrays allowed. Plain text only. mode scripted | live reflects actual decision source. verified means tool outcome checked against approved records, never a guarantee of applicant suitability. Return only safe tool aliases. No raw traces. Show IDs projects, showcase, cv-en, cv-tr, film resolve exclusively to owner-approved resources in the UI. Suppress missing assets. Draft opens an editable local contact summary, never sends. Ignore unknown action IDs. No arbitrary URLs, HTML, executable content or automatic navigation.
Errors use {"error":{"code":"unavailable"}} with invalid_input (400/413/422), forbidden (403), conflict (409), rate_limited (429), unavailable (503/504). Client handles malformed responses and network failures with a localized fallback. No echo of private inputs.
