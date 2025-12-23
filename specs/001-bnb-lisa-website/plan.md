# Implementation Plan: B&B Lisa Website

**Branch**: `001-bnb-lisa-website` | **Date**: December 23, 2025 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-bnb-lisa-website/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a multilingual (Dutch/English) bed and breakfast website for B&B Lisa featuring 2 apartments with photo galleries, real-time availability via Channel Manager API integration, booking request collection, FAQ, events page, and contact functionality. The site will be hosted on strato.nl using a static-first approach with PHP backend components for API integration and form handling.

## Technical Context

**Language/Version**: PHP 8.1+ (backend via WordPress), HTML5/CSS3/JavaScript ES6+ (frontend)

**Framework**: WordPress 6.4+ CMS with custom theme and plugins

**Framework Rationale**: 
WordPress selected over vanilla PHP for significant advantages:
- **Admin Panel**: Owner can manage content without FTP/technical knowledge
- **Plugin Ecosystem**: WPML/Polylang (multilingual), Contact Form 7 (forms), galleries, SEO
- **Strato.nl Support**: One-click WordPress installation, optimized hosting, well-documented
- **Content Management**: WordPress dashboard for apartments, events, FAQ, photos
- **Maintenance**: Lower ongoing maintenance burden vs custom PHP implementation
- **Proven**: Powers 40%+ of websites, mature security updates, large community
- See [research.md](research.md#php-framework-evaluation) for detailed comparison

**Language Selection Rationale**: 
Python was evaluated but rejected for strato.nl deployment:
- Strato.nl supports Python only via CGI (not WSGI/ASGI)
- CGI mode has poor performance (new process per request)
- No pip/virtualenv support on shared hosting
- Cannot use modern frameworks (Flask, FastAPI require WSGI)
- PHP is natively optimized for strato.nl with FastCGI/FPM
- WordPress requires PHP and MySQL
- See [research.md](research.md#hosting-platform-analysis-stratonl) for detailed analysis

**Primary Dependencies**: 
- WordPress Core 6.4+
- MySQL database (included with strato.nl hosting)
- Plugins: WPML or Polylang (multilingual), Contact Form 7 or WPForms (forms)
- Custom Plugin: B&B Lisa Channel Manager (API integration)
- Custom Theme: Child theme based on responsive starter theme
- PHP extensions: cURL, JSON, mbstring (standard in WordPress)

**Storage**: 
- MySQL database for WordPress content (posts, pages, custom fields)
- WordPress Media Library for photos
- Custom plugin for Channel Manager API integration with caching
- WordPress options table for site settings

**Testing**: 
- WordPress unit testing framework (PHPUnit)
- Manual testing via WordPress admin panel
- Frontend JavaScript testing with Jest
- Plugin testing with test instances

**Target Platform**: Strato.nl shared hosting with WordPress support (PHP 8.1+, MySQL, Apache)

**Project Type**: WordPress website with custom theme and Channel Manager integration plugin

**Performance Goals**: 
- Page load <3s on 3G connection
- WordPress caching plugin (W3 Total Cache or WP Super Cache)
- API response caching to minimize Channel Manager calls
- Image optimization plugin for photo galleries
- CDN for static assets

**Constraints**: 
- Strato.nl hosting limitations (shared hosting, no SSH/WP-CLI)
- WordPress admin access for content management
- Plugin-based architecture for maintainability
- File uploads via WordPress Media Library

**Scale/Scope**: 
- 2 apartments (as custom post type)
- ~7 pages (home, 2×apartment details, availability, booking, FAQ, events, contact)
- Expected <1000 visitors/month
- 2 languages (Dutch/English via WPML/Polylang)
- WordPress admin panel for content updates

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Static-First Architecture ✅
- **Status**: PASS
- **Implementation**: Primary content served as static HTML/CSS/JS files. PHP used only for dynamic endpoints (API proxy, form submission).
- **Rationale**: Meets "static by default" principle with server features only where required (API integration, form handling).

### Deterministic Build Output ✅
- **Status**: PASS
- **Implementation**: No build step required. Deployment consists of copying static files + PHP scripts to hosting.
- **Command**: `rsync` or FTP upload of entire directory.
- **Output**: All files in root directory ready for Apache to serve.

### Simple, Durable Routing ✅
- **Status**: PASS
- **Implementation**: Simple directory-based routing. Each page is a separate HTML file or PHP endpoint.
- **404 Handling**: Apache default 404 or custom 404.html page.
- **No client-side routing**: Traditional multi-page application.

### Accessibility Is Required ✅
- **Status**: PASS
- **Commitment**:
  - Semantic HTML5 elements throughout
  - Single `<h1>` per page
  - Keyboard navigation for photo gallery and forms
  - Image `alt` text for all photos
  - Form labels and ARIA attributes
  - Minimum WCAG AA color contrast
  - `lang` attribute on `<html>` (switches between `nl` and `en`)
  - Meta tags: title, description per page
  - `robots.txt` and `sitemap.xml` included
  - OpenGraph tags for social sharing

### Safety & Basics ✅
- **Status**: PASS
- **Implementation**:
  - No secrets in frontend code
  - Channel Manager API credentials stored in PHP config file (outside web root)
  - All external calls use HTTPS
  - Minimal dependencies (vanilla JS, no npm packages)
  - PHPMailer for secure email handling
  - Input sanitization on all form submissions

### Build & Deployment ✅
- **Status**: PASS
- **Commands**:
  - Build: Not required for WordPress core; custom theme/plugin development follows WordPress standards
  - Preview: Local WordPress installation via MAMP/XAMPP or Local by Flywheel
  - Deploy: FTP/SFTP upload or one-click WordPress installer on strato.nl
- **Configuration**: wp-config.php for database and WordPress settings; custom plugin config for Channel Manager API credentials

### Quality Gates ⚠️
- **Status**: PARTIAL
- **Notes**:
  - No CI/CD by default (strato.nl is traditional hosting)
  - Manual deployment workflow (WordPress updates via admin panel or FTP)
  - **Recommended**: Local WordPress testing before deploying to production
  - Unit tests for custom plugin code (WordPress testing framework)
  - Manual testing for theme templates and forms
  - WordPress coding standards compliance
  - Security: Regular WordPress core and plugin updates

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
wordpress/                       # WordPress installation
│
├── wp-content/
│   ├── themes/
│   │   └── bblisa-theme/       # Custom child theme
│   │       ├── style.css        # Theme stylesheet
│   │       ├── functions.php    # Theme functions and hooks
│   │       ├── header.php       # Header template
│   │       ├── footer.php       # Footer template
│   │       ├── index.php        # Main template
│   │       ├── single.php       # Single post template
│   │       ├── page.php         # Page template
│   │       ├── single-apartment.php  # Custom post type template
│   │       ├── single-event.php      # Event template
│   │       ├── page-availability.php # Availability page template
│   │       ├── page-booking.php      # Booking page template
│   │       ├── page-faq.php          # FAQ page template
│   │       ├── template-parts/
│   │       │   ├── apartment-card.php  # Apartment excerpt
│   │       │   ├── event-card.php      # Event excerpt
│   │       │   └── gallery.php         # Photo gallery component
│   │       ├── js/
│   │       │   ├── main.js       # Theme JavaScript
│   │       │   └── gallery.js    # Gallery functionality
│   │       └── css/
│   │           ├── main.css      # Additional theme styles
│   │           └── gallery.css   # Gallery styles
│   │
│   └── plugins/
│       └── bblisa-channel-manager/  # Custom plugin for API integration
│           ├── bblisa-channel-manager.php  # Main plugin file
│           ├── includes/
│           │   ├── class-api-client.php    # Channel Manager API wrapper
│           │   ├── class-availability.php  # Availability data handler
│           │   ├── class-booking.php       # Booking form handler
│           │   ├── class-settings.php      # Admin settings page
│           │   └── class-cache.php         # API response caching
│           ├── admin/
│           │   ├── settings-page.php       # Settings UI
│           │   └── css/
│           │       └── admin.css           # Admin styles
│           └── tests/
│               └── test-api-client.php     # Unit tests
│
├── wp-config.php               # WordPress configuration
├── .htaccess                   # Apache rewrite rules (WordPress generates)
└── README.md                   # Project documentation

config/                          # Custom configuration (outside WordPress core)
└── channel-manager-config.php   # API credentials backup (also in WordPress options)

docs/
└── ChannelManager API_XML.pdf   # API documentation reference

README.md                        # Project documentation
```

**Structure Decision**: Standard WordPress installation with custom theme (bblisa-theme) and custom plugin (bblisa-channel-manager) for Channel Manager API integration. WordPress handles content management, multilingual via plugins, forms via plugins. Custom development isolated in theme and plugin for maintainability.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**Constitutional Amendment Applied**: WordPress CMS Exception (Amendment 1.1.0, ratified 2025-12-23)

This project operates under the WordPress CMS exception defined in `.specify/memory/constitution.md`. The following constitution violations are covered by this amendment:

| Violation | Why Needed | Simpler Alternative Rejected Because | Amendment Coverage |
|-----------|------------|-------------------------------------|-------------------|
| Static-First (Principle I) | WordPress CMS provides admin panel for non-technical owner to manage content (apartments, events, FAQ, photos) without FTP or developer intervention | Pure static approach requires owner to edit JSON files via FTP or request developer changes for every content update; vanilla PHP lacks admin UI | Amendment 1.1.0: WordPress static-first spirit met via caching plugins (W3 Total Cache) |
| Deterministic Build (Principle II) | WordPress requires database setup, plugin installation via UI, and content creation via admin panel - cannot be reproduced from `git clone && build` alone | JSON-based vanilla PHP would be deterministic but lacks content management UI and significantly increases owner maintenance burden | Amendment 1.1.0: Custom code version controlled, WP-CLI scripts provided for setup automation |
| Quality Gates: No CI/CD | Strato.nl is traditional shared hosting without SSH/WP-CLI access; deployment is manual FTP upload | GitHub Actions cannot deploy directly to shared hosting; provider's standard is FTP-based | Amendment 1.1.0: GitHub Actions runs PHPUnit tests on custom plugin code; manual deployment documented |
| Quality Gates: Test Coverage | Original spec did not request tests; tasks generated without test coverage | 80% coverage requirement added per amendment | Amendment 1.1.0: Test tasks required for custom plugin code (see mitigation below) |

**Mitigation per Amendment 1.1.0 Requirements**:

1. ✅ **WordPress Version Documentation**: WordPress 6.4+, PHP 8.1+, MySQL 5.7+ documented in README and quickstart.md
2. ✅ **Required Plugins**: WPML/Polylang, Contact Form 7, ACF, Yoast SEO, W3 Total Cache documented
3. ⚠️ **PHPUnit Tests**: REQUIRED - Must add test tasks for custom plugin (class-api-client.php, class-booking.php, class-availability.php, class-cache.php) to achieve 80% coverage
4. ⚠️ **GitHub Actions**: REQUIRED - Must implement CI workflow to run PHPUnit tests on PRs before merge
5. ✅ **WordPress Caching**: W3 Total Cache plugin installation included (T006, T124)
6. ✅ **Transients API Caching**: Channel Manager API responses cached via WordPress transients (T050-T051)
7. ✅ **Backup Procedures**: UpdraftPlus plugin configuration included (T149)
8. ✅ **Version Control**: Custom theme (bblisa-theme) and plugin (bblisa-channel-manager) in Git (T009)

**Outstanding Requirements** (Must be completed before implementation):
- [ ] Add 20-30 PHPUnit test tasks for custom plugin code (80% coverage target)
- [ ] Create GitHub Actions workflow (.github/workflows/test.yml) to run tests on PRs
- [ ] Document WP-CLI setup script or manual setup steps in quickstart.md for reproducibility

---

## Phase 0: Research & Technology Selection

**Status**: ✅ Complete (documented below)

### WordPress vs Vanilla PHP

**Research Question**: Should we use WordPress CMS or build with vanilla PHP?

**Decision**: WordPress CMS with custom theme and plugin
**Rationale**: 
- **Admin Panel**: Owner can update content (apartments, events, FAQ, photos) without FTP
- **Plugin Ecosystem**: Mature solutions for multilingual (WPML/Polylang), forms (Contact Form 7), galleries, SEO
- **Maintenance**: Lower ongoing burden - WordPress handles security updates, admin UI, media management
- **Strato.nl Support**: One-click installer, optimized hosting, well-documented
- **Custom Development**: Isolated in theme and plugin for Channel Manager integration

**Alternatives Considered**:
- Vanilla PHP: Rejected (requires building admin panel, higher maintenance, owner needs FTP for updates)
- Laravel/Symfony: Rejected (too heavy for shared hosting, requires command-line access)
- Static site generators: Rejected (cannot integrate Channel Manager API without server-side proxy)

See [research.md](research.md#php-framework-evaluation) for detailed comparison.

### Channel Manager API Integration

**Research Question**: How to integrate with the Channel Manager API documented in `ChannelManager API_XML.pdf`?

**Decision**: Custom WordPress plugin with PHP server-side API client
**Rationale**: 
- API requires authentication credentials that cannot be exposed in frontend
- WordPress plugin architecture provides hooks for admin settings, shortcodes for frontend display
- PHP cURL can make XML API calls and return JSON to frontend via AJAX endpoints
- Caching layer (WordPress transients API) can reduce API calls
- Strato.nl supports PHP 8.1+ and MySQL natively

**Alternatives Considered**:
- Client-side API calls: Rejected (exposes credentials)
- Node.js backend: Rejected (not supported on strato.nl shared hosting)
- Direct database access: Rejected (Channel Manager is source of truth)

### Multilingual Implementation

**Research Question**: How to implement Dutch/English language switching?

**Decision**: WordPress multilingual plugin (WPML or Polylang)
**Rationale**:
- Mature, well-maintained plugins with millions of installs
- Handles URL structure (example.com/nl/, example.com/en/)
- Admin UI for translating posts, pages, custom post types
- Widget for language switcher
- SEO-friendly (hreflang tags, translated slugs)
- Integrates with WordPress editor

**Alternatives Considered**:
- Custom translation tables in database: Rejected (reinventing the wheel, high maintenance)
- JSON-based translations: Rejected (requires custom implementation, no admin UI)
- Separate WordPress multisite: Rejected (overkill, higher complexity)

### Photo Gallery/Carousel

**Research Question**: How to implement responsive image carousel?

**Decision**: WordPress built-in gallery blocks + custom CSS/JS enhancements
**Rationale**:
- WordPress Media Library handles image uploads and management
- Gutenberg gallery blocks provide basic layout
- Custom JavaScript for carousel/slider behavior if needed
- Responsive images handled by WordPress (srcset)
- Admin can drag-drop photos in WordPress editor

**Alternatives Considered**:
- Pure custom JavaScript carousel: Rejected (WordPress built-in is simpler)
- Third-party gallery plugin (NextGEN, FooGallery): Rejected (adds bloat, basic gallery sufficient)
- Slick Carousel / Swiper.js: Could be added to theme if carousel needed

### Form Submission

**Research Question**: How to handle form submissions?

**Decision**: Contact Form 7 or WPForms plugin with WordPress email system
**Rationale**:
- Contact Form 7: Free, 5M+ installs, simple shortcode integration
- WPForms: User-friendly drag-drop builder (lite version free)
- WordPress wp_mail() function handles email (uses PHP mail() or SMTP plugin)
- Built-in spam protection (reCAPTCHA, honeypot)
- Form submissions can be saved to database via plugin extensions
- Admin notifications configured in plugin settings

**Alternatives Considered**:
- Custom PHP form handlers: Rejected (WordPress plugins provide better UX and spam protection)
- mailto links: Rejected (poor UX, unreliable)
- Third-party services (Formspree): Rejected (external dependency, data privacy)

### Availability Calendar Display

**Research Question**: How to display monthly availability calendar with Channel Manager data?

**Decision**: Custom plugin shortcode rendering calendar with AJAX API calls
**Rationale**:
- Custom WordPress plugin creates shortcode [bblisa_availability]
- Plugin enqueues JavaScript that fetches data from WordPress AJAX endpoint
- PHP backend in plugin makes Channel Manager API call (server-side)
- WordPress transients API for caching API responses
- Custom JavaScript/CSS for calendar grid display
- Shortcode can be inserted in any page via WordPress editor

**Alternatives Considered**:
- Full custom calendar plugin: Rejected (building from scratch, complex)
- Third-party calendar plugins: Rejected (not designed for booking availability)
- Color-coding for available/booked dates
- Responsive design for mobile

**Alternatives Considered**:
- FullCalendar.js: Rejected (heavyweight, features we don't need)
- Date picker libraries: Rejected (read-only calendar, not date picker)
- Server-rendered calendar: Rejected (needs interactivity)

---

## Phase 1: Design & Contracts

### Data Model

*See [data-model.md](data-model.md) for complete entity definitions and relationships*

**Core Entities**:
1. **Apartment** - Properties, photos, amenities (from JSON file)
2. **Availability** - Date ranges, status (from Channel Manager API)
3. **Booking Request** - Guest info, dates (collected via form, emailed to owner)
4. **Event** - Local events with dates (from JSON file)
5. **FAQ Item** - Questions and answers (from JSON file)
6. **Translation** - UI text in nl/en (from JSON file)

### API Contracts

*See [contracts/](contracts/) directory for complete OpenAPI/interface definitions*

**Frontend → Backend Endpoints**:

```
GET /api/availability.php?apartment_id={id}&month={YYYY-MM}
Response: { "apartment_id": 1, "dates": [ { "date": "2025-01-15", "status": "available", "price": 120 } ] }

POST /api/booking-submit.php
Request: { "name": "", "email": "", "phone": "", "apartment_id": 1, "check_in": "", "check_out": "", "guests": 2, "message": "" }
Response: { "success": true, "message": "Booking request received" }

POST /api/contact-submit.php
Request: { "name": "", "email": "", "phone": "", "message": "" }
Response: { "success": true, "message": "Message sent" }
```

**Backend → Channel Manager API**:
```
[XML requests/responses as documented in ChannelManager API_XML.pdf]
PHP client wrapper provides clean interface to frontend endpoints
```

### Quickstart Guide

*See [quickstart.md](quickstart.md) for complete setup instructions*

**Prerequisites**:
- PHP 8.1+ locally for testing
- Composer for PHPMailer
- Modern browser for frontend testing

**Local Development**:
```bash
# 1. Clone repository
git clone <repo-url>
cd bblisa

# 2. Install PHP dependencies
composer install

# 3. Configure API credentials
cp config/config.sample.php config/config.php
# Edit config/config.php with real credentials

# 4. Start local server
php -S localhost:8000 -t public/

# 5. Visit http://localhost:8000
```

**Deployment to Strato.nl**:
```bash
# 1. Upload via SFTP
# Upload entire public/ directory to web root
# Upload config/ directory one level above web root

# 2. Configure .htaccess if needed

# 3. Test live site
```
