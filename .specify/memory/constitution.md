# Static Web App Constitution

## Core Principles

### I. Static-First
Ship a static site by default: pre-rendered HTML/CSS/JS served from a static host/CDN. Introduce runtime/server features only when there is a clear requirement that cannot be met statically.
Use a mobile-first design.

### II. Deterministic Build Output
The app must be buildable from a clean checkout with a single build command. The build produces a single deployable output folder containing only static assets.

### III. Simple, Durable Routing
If client-side routing is used, it must degrade safely:
- Direct navigation to any route must work in the deployed host (rewrite to `index.html` where supported).
- Unknown routes must render a 404 experience (either real `404.html` for static routes or an in-app not-found page).

### IV. Accessibility Is Required
Pages must use semantic HTML, have a single `h1` per page, and be keyboard-navigable. Images must have appropriate `alt` text (or empty `alt` when decorative).
Provide labels, focus states, and sufficient contrast.
Include metadata: title, meta description, set `lang` on `<html>`
Provide `robots.txt` and `sitemap.xml`; include OpenGraph/Twitter tags for sharing.

### V. Safety & Basics
No secrets in the frontend bundle. External data access must use HTTPS. Dependencies must be kept minimal and maintained.

## Build & Deployment

- The repo must define:
	- a build command (e.g., `npm run build`) and
	- a preview/dev command (e.g., `npm run dev` or `npm run preview`).
- The deploy artifact is the build output directory (e.g., `dist/`, `build/`, or equivalent) and must be treated as the only thing deployed.
- Environment configuration:
	- Client-exposed configuration must be explicitly prefixed/whitelisted (framework convention) and documented.
	- Secrets must never be placed in `.env` files committed to the repo or embedded in client code.
- Base path:
	- If the site is hosted under a subpath, the build must support configuring the base URL/path.


## Quality Gates

- CI must run on every PR:
	- install dependencies
	- build
	- run tests if present (unit/component)
- A PR cannot merge if the build fails.
- Changes that affect routing, headers/meta, or build output must include a quick manual verification note in the PR description (what was checked and how).
- A test coverage of minimal 80%

## Governance

- This constitution is the default set of non-negotiables for the project.
- Any exception requires:
	- a written rationale in the PR,
	- the minimal scope of the exception, and
	- a follow-up item to remove the exception if it was a temporary workaround.
- Amendments must be explicit PRs to this file with a brief migration note if behavior changes.

**Version**: 1.0.0 | **Ratified**: 2025-12-14 | **Last Amended**: 2025-12-14
