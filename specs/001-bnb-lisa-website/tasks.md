# Tasks: B&B Lisa Website

**Feature**: B&B Lisa multilingual bed & breakfast website  
**Branch**: `001-bnb-lisa-website`  
**Date**: December 23, 2025

**Input**: Design documents from `/specs/001-bnb-lisa-website/`
- ✅ plan.md (WordPress 6.4+ with custom theme and plugin)
- ✅ spec.md (6 user stories prioritized P1-P3)
- ✅ research.md (technology decisions)
- ✅ data-model.md (7 entities defined)
- ✅ contracts/api-contracts.md (4 API endpoints)

**Framework**: WordPress 6.4+ CMS with custom theme (bblisa-theme) and custom plugin (bblisa-channel-manager)

**Tests**: Not explicitly requested in specification - test tasks omitted per guidelines

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4, US5, US6)
- All file paths are absolute from WordPress installation root

---

## Phase 1: Setup (WordPress Environment)

**Purpose**: WordPress installation and project initialization

- [ ] T001 Install WordPress 6.4+ locally via Local by Flywheel or MAMP with PHP 8.1+ and MySQL 5.7+
- [ ] T002 Install WPML or Polylang plugin for multilingual support (Dutch/English)
- [ ] T003 [P] Install Contact Form 7 or WPForms Lite plugin for forms
- [ ] T004 [P] Install Advanced Custom Fields (ACF) plugin for custom post type metadata
- [ ] T005 [P] Install Yoast SEO or Rank Math plugin for search optimization
- [ ] T006 [P] Install W3 Total Cache or WP Super Cache plugin for performance
- [ ] T007 Create custom theme directory structure in wp-content/themes/bblisa-theme/
- [ ] T008 Create custom plugin directory structure in wp-content/plugins/bblisa-channel-manager/
- [ ] T009 Initialize Git repository and add .gitignore (exclude wp-config.php, uploads, cache)

---

## Phase 2: Foundational (Core Infrastructure)

**Purpose**: Base theme, plugin scaffolding, custom post types - MUST be complete before user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Custom Theme Foundation

- [ ] T010 Create style.css with WordPress theme header in wp-content/themes/bblisa-theme/style.css
- [ ] T011 Create functions.php with theme setup and enqueue scripts/styles in wp-content/themes/bblisa-theme/functions.php
- [ ] T012 [P] Create header.php template with navigation and language switcher in wp-content/themes/bblisa-theme/header.php
- [ ] T013 [P] Create footer.php template with copyright and contact info in wp-content/themes/bblisa-theme/footer.php
- [ ] T014 [P] Create index.php main template in wp-content/themes/bblisa-theme/index.php
- [ ] T015 [P] Create page.php template for standard pages in wp-content/themes/bblisa-theme/page.php
- [ ] T016 [P] Create 404.php template for not found errors in wp-content/themes/bblisa-theme/404.php

### Custom Post Types

- [ ] T017 Register Apartments custom post type with labels and supports in wp-content/themes/bblisa-theme/functions.php
- [ ] T018 Register Events custom post type with labels and supports in wp-content/themes/bblisa-theme/functions.php
- [ ] T019 [P] Configure ACF field groups for Apartments (capacity, bedrooms, bathrooms, amenities, base_price) via WordPress admin
- [ ] T020 [P] Configure ACF field groups for Events (event_date, event_url, category, is_default) via WordPress admin

### Custom Plugin Foundation

- [ ] T021 Create plugin header file bblisa-channel-manager.php in wp-content/plugins/bblisa-channel-manager/
- [ ] T022 Create plugin directory structure (includes/, admin/, tests/) in wp-content/plugins/bblisa-channel-manager/
- [ ] T023 Create class-settings.php for admin settings page in wp-content/plugins/bblisa-channel-manager/includes/class-settings.php
- [ ] T024 Create admin settings page UI for Channel Manager API credentials in wp-content/plugins/bblisa-channel-manager/admin/settings-page.php
- [ ] T025 Implement settings save/retrieve using WordPress Options API in class-settings.php

### Base Styling and JavaScript

- [ ] T026 [P] Create main.css with base typography and layout styles in wp-content/themes/bblisa-theme/css/main.css
- [ ] T027 [P] Create gallery.css for photo gallery/carousel styles in wp-content/themes/bblisa-theme/css/gallery.css
- [ ] T028 [P] Create main.js with language switcher and utility functions in wp-content/themes/bblisa-theme/js/main.js
- [ ] T029 [P] Enqueue CSS and JavaScript files in theme functions.php

**Checkpoint**: Foundation ready - WordPress installed, theme active, plugins configured, custom post types registered

---

## Phase 2B: PHPUnit Tests for Custom Plugin (Constitution Requirement: 80% Coverage)

**Purpose**: Test coverage for bblisa-channel-manager plugin to meet Amendment 1.1.0 requirement

**⚠️ CONSTITUTION MANDATE**: 80% test coverage required for all custom plugin code

### API Client Tests (class-api-client.php)

- [ ] T030 [P] [TEST] Create tests/test-api-client.php test class extending WP_UnitTestCase
- [ ] T031 [TEST] Test API client instantiation with valid credentials
- [ ] T032 [TEST] Test API client instantiation fails with missing credentials
- [ ] T033 [TEST] Test authentication header generation for API requests
- [ ] T034 [TEST] Test getAvailability() with valid apartment ID and month returns parsed data
- [ ] T035 [TEST] Test getAvailability() with invalid apartment ID returns error
- [ ] T036 [TEST] Test getAvailability() with invalid date format returns error
- [ ] T037 [TEST] Test XML response parsing converts to correct JSON structure
- [ ] T038 [TEST] Test API error handling for 401 Unauthorized response
- [ ] T039 [TEST] Test API error handling for 500 server errors
- [ ] T040 [TEST] Test API timeout handling (connection timeout)
- [ ] T041 [TEST] Mock HTTP requests using pre_http_request filter

### Cache Tests (class-cache.php)

- [ ] T042 [P] [TEST] Create tests/test-cache.php test class extending WP_UnitTestCase
- [ ] T043 [TEST] Test set() stores data in WordPress transients
- [ ] T044 [TEST] Test get() retrieves cached data when fresh
- [ ] T045 [TEST] Test get() returns false when cache expired
- [ ] T046 [TEST] Test get() returns false when cache key doesn't exist
- [ ] T047 [TEST] Test delete() removes transient from database
- [ ] T048 [TEST] Test flush() clears all plugin cache entries
- [ ] T049 [TEST] Test cache key generation is consistent
- [ ] T050 [TEST] Test TTL (15 minutes) is correctly applied

### Availability Handler Tests (class-availability.php)

- [ ] T051 [P] [TEST] Create tests/test-availability.php test class extending WP_UnitTestCase
- [ ] T052 [TEST] Test AJAX endpoint registration for logged-in and non-logged-in users
- [ ] T053 [TEST] Test AJAX handler returns cached availability when cache is fresh
- [ ] T054 [TEST] Test AJAX handler calls API when cache is expired
- [ ] T055 [TEST] Test AJAX handler returns proper JSON response format
- [ ] T056 [TEST] Test AJAX handler validates apartment_id parameter (required, numeric)
- [ ] T057 [TEST] Test AJAX handler validates month parameter (required, YYYY-MM format)
- [ ] T058 [TEST] Test AJAX handler returns error for missing parameters
- [ ] T059 [TEST] Test AJAX handler returns error for invalid date format
- [ ] T060 [TEST] Test availability data transformation for calendar display

### Booking Handler Tests (class-booking.php)

- [ ] T061 [P] [TEST] Create tests/test-booking.php test class extending WP_UnitTestCase
- [ ] T062 [TEST] Test booking form submission hook registration
- [ ] T063 [TEST] Test server-side validation: required fields (name, email, phone, dates, apartment_id, guests)
- [ ] T064 [TEST] Test email format validation
- [ ] T065 [TEST] Test phone number format validation
- [ ] T066 [TEST] Test check_in date must be in future
- [ ] T067 [TEST] Test check_out date must be after check_in date
- [ ] T068 [TEST] Test guests count doesn't exceed apartment capacity
- [ ] T069 [TEST] Test availability check against API before accepting booking
- [ ] T070 [TEST] Test booking rejected when dates unavailable
- [ ] T071 [TEST] Test email generation with correct booking details
- [ ] T072 [TEST] Test wp_mail() is called with correct parameters
- [ ] T073 [TEST] Test sanitization of user inputs (name, email, message)
- [ ] T074 [TEST] Test XSS prevention in user-submitted data

### Settings Tests (class-settings.php)

- [ ] T075 [P] [TEST] Create tests/test-settings.php test class extending WP_UnitTestCase
- [ ] T076 [TEST] Test admin menu registration for settings page
- [ ] T077 [TEST] Test settings page only accessible to administrators
- [ ] T078 [TEST] Test settings page renders form fields
- [ ] T079 [TEST] Test settings save using WordPress Options API
- [ ] T080 [TEST] Test settings retrieval returns saved values
- [ ] T081 [TEST] Test settings retrieval returns defaults when not set
- [ ] T082 [TEST] Test API credentials validation on save
- [ ] T083 [TEST] Test sanitization of API credentials (no HTML, trimmed)

### Integration Tests

- [ ] T084 [P] [TEST] Create tests/test-integration.php for end-to-end flows
- [ ] T085 [TEST] Test full availability flow: cache miss → API call → cache store → return data
- [ ] T086 [TEST] Test full booking flow: form submit → validation → availability check → email send
- [ ] T087 [TEST] Test cache invalidation when new booking submitted
- [ ] T088 [TEST] Test plugin activation registers all hooks correctly
- [ ] T089 [TEST] Test plugin deactivation cleanup (remove transients)

**Test Coverage Goals:**
- class-api-client.php: 85%+ (12 tests)
- class-cache.php: 90%+ (8 tests)
- class-availability.php: 85%+ (10 tests)
- class-booking.php: 80%+ (14 tests)
- class-settings.php: 85%+ (9 tests)
- Integration tests: 5 tests

**Total Test Tasks**: 60 tests

**Checkpoint**: Test suite complete - All plugin classes have ≥80% coverage, CI pipeline passes

---

## Phase 3: User Story 1 - Browse and Learn About B&B Lisa (Priority: P1) 🎯 MVP

**Goal**: Potential guests can visit the website, view the landing page, browse apartments with photo galleries, and learn about the property

**Independent Test**: Navigate to homepage, click through to apartment detail pages, view photo galleries. All content displays in Dutch and English.

### Implementation for User Story 1

- [ ] T030 [P] [US1] Create homepage template (front-page.php) with B&B Lisa introduction in wp-content/themes/bblisa-theme/front-page.php
- [ ] T031 [P] [US1] Add homepage hero section with welcome message and CTA in front-page.php
- [ ] T032 [P] [US1] Add apartment cards section to homepage linking to apartment details in front-page.php
- [ ] T033 [P] [US1] Create single-apartment.php template for apartment detail pages in wp-content/themes/bblisa-theme/single-apartment.php
- [ ] T034 [US1] Display apartment title, description, custom fields (capacity, bedrooms, bathrooms, amenities) in single-apartment.php
- [ ] T035 [US1] Implement WordPress gallery block integration for apartment photos in single-apartment.php
- [ ] T036 [US1] Create gallery.php template part for photo carousel component in wp-content/themes/bblisa-theme/template-parts/gallery.php
- [ ] T037 [US1] Implement gallery.js for interactive carousel (prev/next navigation, keyboard controls) in wp-content/themes/bblisa-theme/js/gallery.js
- [ ] T038 [P] [US1] Create apartment-card.php template part for apartment excerpts in wp-content/themes/bblisa-theme/template-parts/apartment-card.php
- [ ] T039 [US1] Add responsive image handling and lazy loading for apartment photos in gallery.js
- [ ] T040 [US1] Style apartment detail pages with CSS Grid/Flexbox layout in main.css
- [ ] T041 [US1] Style photo gallery carousel with CSS animations in gallery.css
- [ ] T042 [P] [US1] Create 2 apartment posts via WordPress admin (Apartment 1 and Apartment 2) with descriptions
- [ ] T043 [P] [US1] Upload sample apartment photos via WordPress Media Library
- [ ] T044 [P] [US1] Translate homepage and apartment content to Dutch using WPML/Polylang
- [ ] T045 [P] [US1] Translate homepage and apartment content to English using WPML/Polylang

**Checkpoint**: User Story 1 complete - Homepage displays, 2 apartments browsable with photo galleries, multilingual content works

---

## Phase 4: User Story 2 - Check Availability and Pricing (Priority: P2)

**⚠️ TEST REQUIREMENT**: Implement T030-T060 (API Client, Cache, Availability tests) BEFORE or ALONGSIDE this phase

**Goal**: Guests can view a calendar showing availability status and pricing per night for each apartment

**Independent Test**: Navigate to availability page, select an apartment, view calendar with available/booked dates and pricing. Calendar data loads from Channel Manager API.

### Impl90 [P] [US2] Create class-api-client.php for Channel Manager API wrapper in wp-content/plugins/bblisa-channel-manager/includes/class-api-client.php
- [ ] T091 [US2] Implement authentication and XML request building in class-api-client.php
- [ ] T092 [US2] Implement getAvailability() method with cURL API call in class-api-client.php
- [ ] T093 [US2] Parse XML response and transform to JSON format in class-api-client.php
- [ ] T094 [US2] Create class-cache.php for WordPress transients API caching in wp-content/plugins/bblisa-channel-manager/includes/class-cache.php
- [ ] T095 [US2] Implement 15-minute cache for availability data in class-cache.php
- [ ] T096 [P] [US2] Create class-availability.php for availability data handler in wp-content/plugins/bblisa-channel-manager/includes/class-availability.php
- [ ] T097 [US2] Register WordPress AJAX endpoint for availability requests in bblisa-channel-manager.php
- [ ] T098 [US2] Implement AJAX handler calling API client with caching in class-availability.php
- [ ] T099 [P] [US2] Create page-availability.php template for availability calendar page in wp-content/themes/bblisa-theme/page-availability.php
- [ ] T100 [US2] Add apartment selector dropdown to availability page in page-availability.php
- [ ] T101 [US2] Add calendar container with month navigation in page-availability.php
- [ ] T102 [US2] Create availability.js for calendar rendering and API calls in wp-content/themes/bblisa-theme/js/availability.js
- [ ] T103 [US2] Implement calendar grid generation with CSS Grid in availability.js
- [ ] T104 [US2] Implement AJAX call to WordPress endpoint for availability data in availability.js
- [ ] T105 [US2] Render calendar dates with color-coding (available=green, booked=red) in availability.js
- [ ] T106 [US2] Display pricing per night on available dates in availability.js
- [ ] T107 [US2] Implement month navigation (prev/next) with API refetch in availability.js
- [ ] T108 [US2] Style availability calendar with responsive design in main.css
- [ ] T109 [P] [US2] Create "Availability" page via WordPress admin and assign page-availability.php template
- [ ] T110 [P] [US2] Translate availability page content to Dutch using WPML/Polylang
- [ ] T111 [P] [US2] Create "Availability" page via WordPress admin and assign page-availability.php template
- [ ] T066 [P] [US2] Translate availability page content to Dutch using WPML/Polylang
- [ ] T067 [P] [US2] Translate availability page content to English using WPML/Polylang

**Checkpoint**: User Story 2 complete - Availability calendar displays with Channel Manager data, pricing visible, works in both languages

---

## Phase 5: User Story 3 - Get Questions Answered (Priority: P3)

**⚠️ TEST REQUIREMENT**: Tests T030-T060 should pass before Phase 5 completion

**Goal**: Guests can view FAQ page with 10 common questions about B&B Lisa, including parking and pet policies

**Independent Test**: Navigate to FAQ page, view questions organized by category. Content displays in Dutch and English.

### Imp112 [P] [US3] Create page-faq.php template for FAQ page in wp-content/themes/bblisa-theme/page-faq.php
- [ ] T113 [US3] Query FAQ posts ordered by ACF 'order' field in page-faq.php
- [ ] T114 [US3] Group FAQ items by category in page-faq.php
- [ ] T115 [US3] Display FAQ as accordion or expandable sections in page-faq.php
- [ ] T116 [US3] Implement accordion.js for expand/collapse functionality in wp-content/themes/bblisa-theme/js/accordion.js
- [ ] T117 [US3] Style FAQ page with responsive layout in main.css
- [ ] T118 [P] [US3] Create 10 FAQ posts via WordPress admin with questions and answers
- [ ] T119 [P] [US3] Assign FAQ categories via ACF (general, booking, amenities, location, policies)
- [ ] T120 [P] [US3] Translate FAQ content to Dutch using WPML/Polylang
- [ ] T121 [P] [US3] Translate FAQ content to English using WPML/Polylang
- [ ] T122 [P] [US3] Translate FAQ content to Dutch using WPML/Polylang
- [ ] T077 [P] [US3] Translate FAQ content to English using WPML/Polylang
- [ ] T078 [P] [US3] Create "FAQ" page via WordPress admin and assign page-faq.php template

**Checkpoint**: User Story 3 complete - FAQ page displays 10 questions with answers, organized by category, works in both languages

---

## Phase 6: User Story 4 - Make a Booking Request (Priority: P2)

**Goal**: Guests can submit a booking request form with their details, selected dates, and apartment choice. Form validates availability in real-time.

**⚠️ TEST REQUIREMENT**: Implement T061-T074 (Booking Handler tests) BEFORE or ALONGSIDE this phase

### Implementation for User Story 4

- [ ] T123 [P] [US4] Install and configure Contact Form 7 or WPForms for booking form via WordPress admin
- [ ] T124 [P] [US4] Create booking form with fields: name, email, phone, apartment_id, check_in, check_out, guests, message via plugin admin
- [ ] T125 [US4] Configure form field validation rules (required fields, email format, date format) in plugin settings
- [ ] T126 [P] [US4] Create page-booking.php template for booking page in wp-content/themes/bblisa-theme/page-booking.php
- [ ] T127 [US4] Embed booking form shortcode in page-booking.php template
- [ ] T128 [US4] Create booking-form.js for client-side validation and availability checking in wp-content/themes/bblisa-theme/js/booking-form.js
- [ ] T129 [US4] Implement date range validation (check_out > check_in > today) in booking-form.js
- [ ] T130 [US4] Implement real-time availability check via AJAX before form submission in booking-form.js
- [ ] T131 [US4] Display error messages for unavailable dates in booking-form.js
- [ ] T132 [US4] Create class-booking.php for booking form handler in wp-content/plugins/bblisa-channel-manager/includes/class-booking.php
- [ ] T133 [US4] Register WordPress hook for form submission processing in bblisa-channel-manager.php
- [ ] T134 [US4] Implement server-side validation in class-booking.php (sanitize inputs, validate dates)
- [ ] T135 [US4] Check availability against API before accepting booking in class-booking.php
- [ ] T136 [US4] Generate booking confirmation email to owner with all details in class-booking.php
- [ ] T137 [US4] Send confirmation email using WordPress wp_mail() function in class-booking.php
- [ ] T138 [US4] Display success message to user after submission in booking-form.js
- [ ] T139 [US4] Style booking form with consistent branding in main.css
- [ ] T140 [P] [US4] Create "Booking" page via WordPress admin and assign page-booking.php template
- [ ] T141 [P] [US4] Translate booking form labels and messages to Dutch using WPML/Polylang or form plugin settings
- [ ] T142 [P] [US4] Translate booking form labels and messages to English using WPML/Polylang or form plugin settings

**Language Persistence (FR-041)**

- [ ] T143 Persistence (FR-041)**

- [ ] T099 [P] [US4] Test language persistence: verify selected language persists when navigating from booking page to other pages (. Tests T061-T074 pass with ≥80% coverage.

---

## Phase 7: User Story 5 - Contact the Property Owner (Priority: P3)

**Goal**: Guests can find contact information and send messages to the property owner via contact form

**Independent Test**: Navigate to contact page, view contact details, submit message via form, receive confirmation

### Implementation for User Story 5

- [ ] T144 [P] [US5] Create contact form using Contact Form 7 or WPForms with fields: name, email, phone (optional), subject, message via plugin admin
- [ ] T145 [US5] Configure contact form validation and email notifications in plugin settings
- [ ] T146 [P] [US5] Create page-contact.php template for contact page in wp-content/themes/bblisa-theme/page-contact.php
- [ ] T147 [US5] Add contact information display (email, phone, address) to page-contact.php
- [ ] T148 [US5] Embed contact form shortcode in page-contact.php
- [ ] T149 [US5] Optionally add Google Maps embed for location in page-contact.php
- [ ] T150 [US5] Style contact page layout with split design (info + form) in main.css
- [ ] T151 [P] [US5] Create "Contact" page via WordPress admin and assign page-contact.php template
- [ ] T152 [P] [US5] Translate contact page content and form labels to Dutch using WPML/Polylang
- [ ] T153 [P] [US5] Create "Contact" page via WordPress admin and assign page-contact.php template
- [ ] T108 [P] [US5] Translate contact page content and form labels to Dutch using WPML/Polylang
- [ ] T109 [P] [US5] Translate contact page content and form labels to English using WPML/Polylang

**Checkpoint**: User Story 5 complete - Contact page displays info and working form, emails sent successfully

---

## Phase 8: User Story 6 - Discover Local Events (Priority: P3)

**Goal**: Guests can view upcoming local events for the next 3 months to plan activities during their stay

**Independent Test**: Navigate to events page, see upcoming events with dates and descriptions. When no events exist, see default curated list.

### Impl54 [P] [US6] Create single-event.php template for individual event pages in wp-content/themes/bblisa-theme/single-event.php
- [ ] T155 [P] [US6] Create page-events.php template for events listing page in wp-content/themes/bblisa-theme/page-events.php
- [ ] T156 [P] [US6] Create event-card.php template part for event excerpts in wp-content/themes/bblisa-theme/template-parts/event-card.php
- [ ] T157 [US6] Implement event filtering logic (show events within 3 months) in page-events.php
- [ ] T158 [US6] Implement fallback to default events when no upcoming events exist in page-events.php
- [ ] T159 [US6] Display event cards with title, date, location, category, description in event-card.php
- [ ] T160 [US6] Add "Read More" links to external event URLs in event-card.php
- [ ] T161 [US6] Style events page with grid layout for event cards in main.css
- [ ] T162 [P] [US6] Create "Events" page via WordPress admin and assign page-events.php template
- [ ] T163 [US6] Create sample event posts via WordPress admin (5 upcoming + 5 default/recurring events)
- [ ] T164 [US6] Set custom fields for events (event_date, event_url, category, is_default) via ACF
- [ ] T165 [P] [US6] Translate event content to Dutch using WPML/Polylang
- [ ] T166 [US6] Set custom fields for events (event_date, event_url, category, is_default) via ACF
- [ ] T121 [P] [US6] Translate event content to Dutch using WPML/Polylang
- [ ] T122 [P] [US6] Translate event content to English using WPML/Polylang

**Checkpoint**: User Story 6 complete - Events page displays upcoming events or default list, fully multilingual

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements affecting multiple user stories, SEO, accessibility, deployment

**⚠️ TEST REQUIREMENT**: All plugin tests (T030-T089) must pass with ≥80% coverage before deployment

### SEO and Performance

- [ ] T167 [P] Configure Yoast SEO meta titles and descriptions for all pages
- [ ] T168 [P] Generate XML sitemap using Yoast SEO
- [ ] T169 [P] Create robots.txt file in WordPress root
- [ ] T170 [P] Add OpenGraph tags for social media sharing in header.php
- [ ] T171 [P] Configure W3 Total Cache for page caching, browser caching, minification
- [ ] T172 [P] Optimize uploaded images using Smush or EWWW Image Optimizer plugin
- [ ] T173 [P] Configure lazy loading for apartment and event photos

### Accessibility

- [ ] T174 [P] Audit all templates for semantic HTML5 elements (nav, main, article, aside)
- [ ] T175 [P] Ensure single h1 per page and proper heading hierarchy
- [ ] T176 [P] Add ARIA labels to navigation, forms, and interactive elements
- [ ] T177 [P] Test keyboard navigation for all interactive components
- [ ] T178 [P] Verify color contrast ratios meet WCAG AA standards
- [ ] T179 [P] Add skip-to-content link in header.php

### Responsive Design

- [ ] T180 [P] Test and fix mobile layout for all templates (viewport <768px)
- [ ] T181 [P] Test and fix tablet layout for all templates (viewport 768px-1024px)
- [ ] T182 [P] Optimize photo gallery for touch gestures on mobile

### Error Handling and Security

- [ ] T183 [P] Implement proper error messages for form validation failures
- [ ] T184 [P] Add CSRF protection to custom AJAX endpoints in plugin
- [ ] T185 [P] Sanitize and escape all user inputs in custom plugin code
- [ ] T186 [P] Add rate limiting for form submissions (5 per 15 minutes per IP)
- [ ] T187 [P] Configure HTTPS redirect in .htaccess
- [ ] T188 [P] Hide WordPress version and sensitive information

### Test Coverage Validation

- [ ] T189 Run full PHPUnit test suite: `vendor/bin/phpunit`
- [ ] T190 Generate coverage report: `vendor/bin/phpunit --coverage-html coverage-html`
- [ ] T191 Verify ≥80% coverage for all plugin classes (constitution requirement)
- [ ] T192 Fix any failing tests or coverage gaps
- [ ] T193 Commit coverage report to repository

### Documentation and Deployment

- [ ] T194 [P] Update README.md with project overview, installation instructions, and requirements
- [ ] T195 [P] Document Channel Manager API configuration in docs/ folder
- [ ] T196 [P] Create deployment checklist for Strato.nl FTP upload
- [ ] T197 [P] Export local database for production import
- [ ] T198 Deploy WordPress site to Strato.nl via one-click installer or FTP
- [ ] T199 Import database and update site URLs for production domain
- [ ] T200 Test all pages and forms on production environment
- [ ] T201 [P] Configure automated backups using UpdraftPlus plugin
- [ PHPUnit Tests (Phase 2B)**: Can start after T021-T025 (plugin foundation) - REQUIRED for constitution compliance
- **User Story 1 (Phase 3)**: Depends on Foundational (Phase 2) - MVP delivery point
- **User Story 2 (Phase 4)**: Depends on Foundational (Phase 2), REQUIRES tests T030-T060 complete - Can run in parallel with US1 if different developers
- **User Story 3 (Phase 5 - FAQ)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **User Story 4 (Phase 6 - Booking)**: Depends on Foundational (Phase 2) and US2 (needs availability API), REQUIRES tests T061-T074 complete
- **User Story 5 (Phase 7 - Contact)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **User Story 6 (Phase 8 - Events)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **Polish (Phase 9)**: Depends on all desired user stories being complete, ALL TESTS (T030-T089) must pass with ≥80% coverag

- **Setup (Phase 1)**: No dependencies - start immediately with WordPress installation
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational (Phase 2) - MVP delivery point
- **User Story 2 (Phase 4)**: Depends on Foundational (Phase 2) - Can run in parallel with US1 if different developers
- **User Story 3 (Phase 5 - FAQ)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **User Story 4 (Phase 6 - Booking)**: Depends on Foundational (Phase 2) and US2 (needs availability API for validation)
- **User Story 5 (Phase 7 - Contact)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **User Story 6 (Phase 8 - Events)**: Depends on Foundational (Phase 2) - Can run in parallel with other stories
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Independent - only needs Foundational phase
- **User Story 2 (P2)**: Independent - only needs Foundational phase
- **User Story 3 (P2)**: Depends on User Story 2 (needs availability API endpoint for real-time validation)
- **User Story 4 (P3)**: Independent - only needs Foundational phase
- **User Story 5 (P3)**: Independent - only needs Foundational phase
- **User Story 6 (P3)**: Independent - only needs Foundational phase

### Parallel Opportunities

**Within Setup (Phase 1)**:
- T003, T004, T005, T006 (plugin installations) can all run in parallel

**Within Foundational (Phase 2)**:
- T012, T013, T014, T015, T016 (template files) can run in parallel
- T019, T020 (ACF configurations) can run in parallel
- T026, T027, T028 (CSS/JS files) can run in parallel

**Within User Story 1**:
- T030, T031, T032 (homepage sections) can run in parallel after template created
- T038, T039 (apartment card component) can run in parallel with main templates
- T042, T043, T044, T045 (content creation and translation) can run in parallel

**Between User Stories** (if multiple developers):
- After Foundational complete, US1, US2, US4, US5, US6 can all start in parallel
- US3 must wait for US2 to complete the availability API

**Within Polish (Phase 9)**:
- Almost all tasks marked [P] can run in parallel (different concerns, different files)

---

## Parallel Example: User Story 1

```bash
# Launch all independent template files together:
Task T030: "Create homepage template (front-page.php)"
Task T033: "Create single-apartment.php template"
Task T038: "Create apartment-card.php template part"

# Launch all content creation together:
Task T042: "Create 2 apartment posts via WordPress admin"
Task T043: "Upload sample apartment photos via Media Library"

# Launch all translations together:
Task T044: "Translate homepage and apartment content to Dutch"
Task T045: "Translate homepage and apartment content to English"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. **CoPHPUnit Tests** (Phase 2B): 60 tests → 80% coverage (constitution requirement)
3. **+ User Story 1** (Phase 3): 16 tasks → MVP: Browse apartments ✅
4. **+ User Story 2** (Phase 4): 22 tasks → Check availability and pricing ✅
5. **+ User Story 3** (Phase 5 - FAQ): 11 tasks → FAQ self-service ✅
6. **+ User Story 4** (Phase 6 - Booking): 21 tasks → Make booking requests ✅
7. **+ User Story 5** (Phase 7 - Contact): 10 tasks → Contact form ✅
8. **+ User Story 6** (Phase 8 - Events): 13 tasks → Events page ✅
9. **+ Polish** (Phase 9): 36 tasks → Production-ready site with validated test coverage ✅

**Total Tasks**: 218 tasks (153 implementation + 60 tests + 5 test validation)

1. **Foundation** (Phase 1 + 2): 29 tasks → WordPress ready for development
2. **+ User Story 1** (Phase 3): 16 tasks → MVP: Browse apartments ✅
3. **+ User Story 2** (Phase 4): 22 tasks → Check availability and pricing ✅
4. **+ User Story 3** (Phase 5 - FAQ): 11 tasks → FAQ self - 29 tasks
2. **Once plugin foundation done (T021-T025)**:
   - Developer A: API Client tests (T030-T041) + Cache tests (T042-T050) - 19 tests
   - Developer B: Availability tests (T051-T060) + Settings tests (T075-T083) - 19 tests
   - Developer C: Booking tests (T061-T074) + Integration tests (T084-T089) - 20 tests
3. **Once tests scaffolded**:
   - Developer A: User Story 1 (Browse apartments) - 16 tasks
   - Developer B: User Story 2 (Availability calendar) + implement classes - 22 tasks
   - Developer C: User Story 3 + 5 (FAQ + Contact) - 21 tasks
4. **After US2 complete**:
   - Developer A or B: User Story 4 (Booking form) + implement class-booking.php - 21 tasks
   - Developer C: User Story 6 (Events) - 13 tasks
5. **All team**: Polish, test validation & deployment (Phase 9) - 36

With 3 developers after Foundational phase:

1. **All team**: Complete Setup + Foundational (Phase 1-2)
2. **Once Foundational done**:
   - Developer A: User Story 1 (Browse apartments) - 16 tasks
   - Developer B: User Story 2 (Availability calendar) - 22 tasks
   - Developer C: User Story 3 + 5 (FAQ + Contact) - 21 tasks
3. **After US2 complete**:
   - Developer A or B: User Story 4 (Booking form) - 21 tasks (needs US2 API)
   - Developer C: User Story 6 (Events) - 13 tasks
4. **All team**: Polish & deployment (Phase 9) - 31 tasks

---218 tasks across 9 phases (153 implementation + 60 PHPUnit tests + 5 test validation)
- **User Stories**: 6 stories (4 at P1-P2, 2 at P3 priority)
- **Test Coverage**: 60 PHPUnit tests targeting ≥80% coverage (constitution Amendment 1.1.0 requirement)
- **MVP Scope**: Phase 1-3 (45 tasks) delivers browsable apartment website
- **Constitution Compliance**: Phase 2B (60 tests) + Phase 9 validation (5 tasks) ensures 80% coverage mandate
- **Full Feature**: All phases (218 tasks) delivers complete booking website with multilingual support and validated test coverage
- **Parallel Opportunities**: 50+ tasks marked [P] can run concurrently, all tests can be implemented in parallel with corresponding classesating pages, configuring plugins) - document these steps in quickstart.md
- **Channel Manager API**: Ensure API credentials are configured before testing US2 and US3
- **WPML/Polylang**: Choose one multilingual plugin and stick with it throughout
- **Contact Form Plugin**: Choose Contact Form 7 OR WPForms, not both
- **Testing Checkpoints**: Stop at each phase checkpoint to validate story works independently
- **Commit Strategy**: Commit after each completed task or logical group (e.g., all templates for one story)
- **Deployment**: Phase 9 includes production deployment - test thoroughly on local environment first

---

## Summary

- **Total Tasks**: 153 tasks across 9 phases
- **User Stories**: 6 stories (4 at P1-P2, 2 at P3 priority)
- **MVP Scope**: Phase 1-3 (45 tasks) delivers browsable apartment website
- **Full Feature**: All phases (153 tasks) delivers complete booking website with multilingual support
- **Parallel Opportunities**: 50+ tasks marked [P] can run concurrently
- **Framework**: WordPress CMS reduces custom code, leverages plugin ecosystem
- **Tests**: Not included per specification (no TDD requirement mentioned)
