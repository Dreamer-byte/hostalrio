# Verification record

Local implementation checks run on 2026-12-20. No deployment or external account changes were made.

| Check | Result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Passed from a clean `node_modules` path using the unchanged `package-lock.json`. The first attempt hit Windows `EPERM` removing native files; a temporary backup was retained because Windows denied cleanup of locked native binaries. |
| `npm run typecheck` | Passed. |
| `npm test` | Passed: 8 tests, including Managua dates, date ordering, guest bounds, WhatsApp encoding, locale routing, photo catalog assets, and carousel limits. |
| `SITE_URL=https://example.test npm run build` | Passed: Vite build and Spanish/English prerender. `example.test` was used only as a local build value. |
| `npm run verify:build` | Passed: both locale documents, metadata, schema, robots/sitemap, static 404 file, and F09 source-bank exclusion. |
| Local Vite preview HTTP smoke check | `/` and `/en/` each returned HTTP 200 and prerendered `<main>` content when checked within the preview process. |
| `git diff --check` | Passed for implementation files. The pre-existing unresolved `.gitignore` conflict was excluded and left untouched. |

## Not verified in this environment

- Visual review at 320, 360, 390, 768, 1024, 1366, and 1920 px, 200% zoom, and both locales. The user's browser could not reach the sandbox preview server; opening a local `file:` URL was blocked by browser policy. No attempt was made to bypass that policy.
- Lighthouse scores, browser-driven interaction tests, console/network inspection, and the Vercel preview's real 404 behavior.
- Production image rights, the WhatsApp number, current address wording, and other owner-confirmation items listed in `content-sources.md`.

The local build is a release candidate. Review it with `npm run preview -- --host 127.0.0.1`; do not publish until the listed content and visual checks are complete.
