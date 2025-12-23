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

## Exceptions

### WordPress CMS Projects (Amendment 1.1.0)

**Ratified**: 2025-12-23  
**Applies To**: Projects using WordPress or similar database-backed CMS platforms

**Exempted Principles**:
- **I. Static-First Architecture** (Partial Exception)
- **II. Deterministic Build Output** (Partial Exception)
- **Quality Gates: CI/CD Requirements** (Partial Exception)

**Rationale**:

WordPress and similar CMS platforms provide critical business value through admin panels that enable non-technical owners to manage content (text, images, events, translations) without developer intervention. This significantly reduces ongoing maintenance costs and empowers content owners.

However, WordPress fundamentally conflicts with strict static-first architecture:
1. **Dynamic by Design**: WordPress requires PHP + MySQL for runtime content delivery
2. **Non-Deterministic Setup**: Database schema, plugin configuration, and content creation occur via admin UI, not code
3. **No Build Pipeline**: WordPress has no equivalent to `npm run build` - deployment is database + file upload

**Exception Scope** (Minimal):

WordPress projects MUST still comply with these requirements:
- ✅ **Static-First Spirit**: Use WordPress for content management only. Serve pages via WordPress's built-in caching (W3 Total Cache, WP Super Cache) to approximate static delivery. Avoid dynamic queries on every request where possible.
- ✅ **Deterministic Custom Code**: All custom theme and plugin code MUST be version-controlled and reproducible from Git checkout. Use WP-CLI scripts where possible for automated setup.
- ✅ **Accessibility**: All accessibility requirements (semantic HTML, ARIA, keyboard nav, WCAG AA) remain mandatory.
- ✅ **Safety**: API credentials, input sanitization, HTTPS requirements remain mandatory.
- ✅ **Testing**: Custom plugin/theme code MUST have 80% test coverage using PHPUnit/WordPress test framework. WordPress core and third-party plugins are exempt from coverage calculation.
- ⚠️ **CI Pipeline**: Implement GitHub Actions to run tests on custom code. Full build pipeline not required, but tests must run on PRs and block merge on failure.

**Mitigation Requirements**:

Projects claiming this exception MUST:
1. Document WordPress version and required plugins in README
2. Provide setup script (WP-CLI or manual steps) to reproduce environment
3. Implement PHPUnit tests for all custom PHP code (80% coverage minimum)
4. Use GitHub Actions or similar to run tests on PRs
5. Enable WordPress caching plugins (W3 Total Cache, WP Super Cache) in production
6. Limit server-side dynamic queries - leverage WordPress transients API for caching
7. Document database backup and restore procedures
8. Version control all custom theme/plugin code

**Future Considerations**:

For projects requiring stricter static compliance, consider:
- **Headless WordPress**: Use WordPress as content API, static site generator (Next.js, Eleventy) for frontend
- **Statically Generated WordPress**: WP2Static or Simply Static plugins to export static HTML
- **Alternative**: Vanilla PHP with JSON files (original spec.md approach)

This exception acknowledges that content management ease-of-use can outweigh architectural purity in specific business contexts (small businesses, non-technical owners, hosting constraints).

**Amendment Approval**: Required for B&B Lisa project (001-bnb-lisa-website) deployed to Strato.nl shared hosting with non-technical owner.

---

## Governance

- This constitution is the default set of non-negotiables for the project.
- Any exception requires:
	- a written rationale in the PR,
	- the minimal scope of the exception, and
	- a follow-up item to remove the exception if it was a temporary workaround.
- Amendments must be explicit PRs to this file with a brief migration note if behavior changes.

**Version**: 1.1.0 | **Ratified**: 2025-12-14 | **Last Amended**: 2025-12-23

**Amendment History**:
- **1.1.0** (2025-12-23): Added WordPress CMS exception for database-backed content management systems
- **1.0.0** (2025-12-14): Initial constitution ratified
