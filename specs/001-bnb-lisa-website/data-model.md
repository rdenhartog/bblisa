# Data Model: B&B Lisa Website

**Feature**: 001-bnb-lisa-website  
**Date**: December 23, 2025

## Overview

This document defines the data entities, their attributes, relationships, and validation rules for the B&B Lisa website. The system uses a hybrid data approach: **WordPress/MySQL database** for content management (apartments, events, FAQ, translations), and Channel Manager API for real-time availability/pricing.

**Storage Architecture**: WordPress CMS with custom theme and plugin on MySQL 5.7+ database. Content editors manage data through WordPress admin panel, not JSON files.

---

## Entity Definitions

### 1. Apartment

**Description**: Represents one of the 2 rentable units at B&B Lisa.

**Storage**: WordPress custom post type `apartment` with Advanced Custom Fields (ACF) for metadata, stored in MySQL `wp_posts` and `wp_postmeta` tables

**Attributes**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | integer | Yes | 1-2 | Unique apartment identifier |
| `name` | object | Yes | `{ nl: string, en: string }` | Apartment name in both languages |
| `description` | object | Yes | `{ nl: string, en: string }` | Full description, max 1000 chars per language |
| `short_description` | object | Yes | `{ nl: string, en: string }` | Summary for listings, max 200 chars |
| `capacity` | integer | Yes | 1-6 | Maximum number of guests |
| `bedrooms` | integer | Yes | ≥0 | Number of bedrooms |
| `bathrooms` | integer | Yes | ≥0 | Number of bathrooms |
| `size_sqm` | integer | No | >0 | Size in square meters |
| `amenities` | array | Yes | Array of strings | List of amenity keys (e.g., "wifi", "kitchen") |
| `photos` | array | Yes | Array of Photo objects | Ordered list of photos |
| `base_price` | float | Yes | >0 | Base nightly rate for 2 people (EUR) |

**Photo Object**:
```json
{
  "filename": "apartment-1-living-room.jpg",
  "alt": { "nl": "Gezellige woonkamer", "en": "Cozy living room" },
  "caption": { "nl": "...", "en": "..." },
  "order": 1
}
```

**WordPress Implementation**:
- **Post Type**: `apartment` custom post type
- **Title/Description**: WordPress post title and content (WPML/Polylang handles translations)
- **Custom Fields (ACF)**:
  - `capacity` (Number field)
  - `bedrooms` (Number field)
  - `bathrooms` (Number field)
  - `size_sqm` (Number field)
  - `amenities` (Checkbox field with predefined options)
  - `base_price` (Number field)
- **Photos**: WordPress Media Library attachments via Featured Image and Gallery blocks
- **Multilingual**: WPML/Polylang creates separate posts per language with linked translations

**Database Tables**:
- `wp_posts`: Post title, content, status, post_type='apartment'
- `wp_postmeta`: ACF custom fields (capacity, bedrooms, etc.)
- `wp_term_relationships`: Taxonomy associations
- `wp_icl_translations`: WPML language links (if using WPML)

**Relationships**:
- Has many `Availability Period` (via Channel Manager API)
- Has many `Photos` (embedded in apartment object)
- Referenced by `Booking Request`

---

### 2. Availability Period

**Description**: Represents date ranges showing when apartments are available or booked.

**Storage**: Channel Manager API (external system)

**Attributes** (API Response):
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `apartment_id` | integer | Yes | Reference to apartment |
| `date` | string | Yes | Date in YYYY-MM-DD format |
| `status` | string | Yes | "available" \| "booked" \| "blocked" |
| `price` | float | Yes | Nightly rate for this date (EUR) |
| `min_stay` | integer | No | Minimum nights required |

**API Endpoint** (via proxy):
```
GET /api/availability.php?apartment_id=1&month=2025-01
```

**Response Format**:
```json
{
  "apartment_id": 1,
  "month": "2025-01",
  "dates": [
    {
      "date": "2025-01-15",
      "status": "available",
      "price": 120.00,
      "min_stay": 2
    },
    {
      "date": "2025-01-16",
      "status": "booked",
      "price": 120.00,
      "min_stay": 2
    }
  ],
  "cached_at": "2025-01-10T14:30:00Z"
}
```

**Validation Rules**:
- Dates must be valid ISO 8601 format
- Status must be one of allowed values
- Price must be positive number
- Past dates should be marked as unavailable

**Relationships**:
- Belongs to `Apartment`
- Referenced when creating `Booking Request`

---

### 3. Booking Request

**Description**: Represents a guest's request to reserve an apartment. Collected via form, not stored persistently (emailed to owner).

**Storage**: Transient (form submission → email → not stored)

**Attributes**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | string | Yes | 2-100 chars | Guest full name |
| `email` | string | Yes | Valid email format | Guest email address |
| `phone` | string | Yes | 10-20 chars | Guest phone number |
| `apartment_id` | integer | Yes | 1-2 | Selected apartment |
| `check_in` | string | Yes | YYYY-MM-DD, future date | Check-in date |
| `check_out` | string | Yes | YYYY-MM-DD, after check_in | Check-out date |
| `guests` | integer | Yes | 1-6 | Number of guests |
| `message` | string | No | Max 1000 chars | Additional requests/questions |
| `language` | string | Yes | "nl" \| "en" | Form submission language |
| `submitted_at` | string | Auto | ISO 8601 timestamp | Submission timestamp |

**Validation Rules**:
- `check_in` must be at least tomorrow
- `check_out` must be after `check_in`
- `guests` must not exceed apartment capacity
- All dates must be available (checked against API)
- Email format must be valid
- Phone should match international format (basic regex)

**Form POST Format**:
```json
{
  "name": "Jan Jansen",
  "email": "jan@example.com",
  "phone": "+31612345678",
  "apartment_id": 1,
  "check_in": "2025-02-15",
  "check_out": "2025-02-18",
  "guests": 2,
  "message": "Arriving late, please arrange key pickup",
  "language": "nl"
}
```

**Email Template** (sent to owner):
```
Subject: [B&B Lisa] Nieuwe boeking aanvraag - Appartement 1

Naam: Jan Jansen
Email: jan@example.com
Telefoon: +31612345678

Appartement: Appartement Zonnig (#1)
Check-in: 15 februari 2025
Check-out: 18 februari 2025
Aantal gasten: 2
Aantal nachten: 3

Bericht:
Arriving late, please arrange key pickup

---
Ingediend op: 10-01-2025 om 14:30
```

**Relationships**:
- References `Apartment`
- Validation checks `Availability Period` data

---

### 4. Contact Message

**Description**: Represents an inquiry or message from a potential guest. Collected via contact form, emailed to owner.

**Storage**: Transient (form submission → email → not stored)

**Attributes**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | string | Yes | 2-100 chars | Sender full name |
| `email` | string | Yes | Valid email format | Sender email address |
| `phone` | string | No | 10-20 chars | Optional phone number |
| `subject` | string | No | Max 200 chars | Message subject |
| `message` | string | Yes | 10-2000 chars | Message content |
| `language` | string | Yes | "nl" \| "en" | Form submission language |
| `submitted_at` | string | Auto | ISO 8601 timestamp | Submission timestamp |

**Form POST Format**:
```json
{
  "name": "Marie Dubois",
  "email": "marie@example.com",
  "phone": "",
  "subject": "Question about parking",
  "message": "Do you have parking available for a larger vehicle?",
  "language": "en"
}
```

**Email Template**:
```
Subject: [B&B Lisa Contact] Question about parking

From: Marie Dubois
Email: marie@example.com
Phone: (not provided)

Subject: Question about parking

Message:
Do you have parking available for a larger vehicle?

---
Submitted on: 2025-01-10 at 14:45
Language: English
```

---

### 5. Event

**Description**: Represents an upcoming event in the surrounding area displayed on the events page.

**Storage**: WordPress custom post type `event` with Advanced Custom Fields (ACF), stored in MySQL `wp_posts` and `wp_postmeta` tables

**Attributes**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | integer | Yes | Unique | Event identifier |
| `title` | object | Yes | `{ nl: string, en: string }` | Event name, max 200 chars |
| `description` | object | Yes | `{ nl: string, en: string }` | Event description, max 1000 chars |
| `location` | string | Yes | Max 200 chars | Venue or location name |
| `start_date` | string | Yes | YYYY-MM-DD | Event start date |
| `end_date` | string | No | YYYY-MM-DD, ≥start_date | Event end date (for multi-day events) |
| `category` | string | Yes | Predefined categories | Event type (see categories below) |
| `url` | string | No | Valid URL | External link for more info |
| `recurring` | boolean | Yes | true/false | Whether this is a recurring event |
| `is_default` | boolean | Yes | true/false | Shown when no upcoming events |

**Categories**:
- `festival` - Festivals and celebrations
- `market` - Markets and fairs
- `culture` - Museums, theaters, exhibitions
- `sports` - Sports events
- `nature` - Hiking, nature activities
- `food` - Culinary events, restaurants

**WordPress Implementation**:
- **Post Type**: `event` custom post type
- **Title/Description**: WordPress post title and content (WPML/Polylang handles translations)
- **Custom Fields (ACF)**:
  - `event_date` (Date Picker field for start_date)
  - `event_end_date` (Date Picker field, optional)
  - `location` (Text field)
  - `category` (Select field: festival, market, culture, sports, nature, food)
  - `event_url` (URL field, optional)
  - `recurring` (True/False field)
  - `is_default` (True/False field)
- **Multilingual**: WPML/Polylang creates separate posts per language

**Database Tables**:
- `wp_posts`: Post title, content, status, post_type='event'
- `wp_postmeta`: ACF custom fields (event_date, location, category, etc.)

**Display Logic**:
- Show events where `start_date` is within next 3 months
- If no upcoming events, show all events where `is_default = true`
- Sort by `start_date` ascending

**Relationships**: None (independent entity)

---

### 6. FAQ Item

**Description**: Represents a single question and answer pair for the FAQ page.

**Storage**: WordPress custom post type `faq` (or standard posts with 'faq' category) with Advanced Custom Fields, stored in MySQL `wp_posts` and `wp_postmeta` tables

**Attributes**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | integer | Yes | Unique | FAQ item identifier |
| `question` | object | Yes | `{ nl: string, en: string }` | Question text, max 200 chars |
| `answer` | object | Yes | `{ nl: string, en: string }` | Answer text, max 1000 chars |
| `category` | string | Yes | Predefined categories | FAQ grouping |
| `order` | integer | Yes | ≥0 | Display order |

**Categories**:
- `general` - General information
- `booking` - Booking and reservations
- `amenities` - Facilities and services
- `location` - Location and accessibility
- `policies` - House rules and policies

**WordPress Implementation**:
- **Post Type**: `faq` custom post type (or standard posts with 'faq' category)
- **Question**: WordPress post title (WPML/Polylang handles translations)
- **Answer**: WordPress post content (WPML/Polylang handles translations)
- **Custom Fields (ACF)**:
  - `category` (Select field: general, booking, amenities, location, policies)
  - `order` (Number field for display ordering)
- **Multilingual**: WPML/Polylang creates separate posts per language

**Database Tables**:
- `wp_posts`: Post title (question), content (answer), post_type='faq'
- `wp_postmeta`: ACF custom fields (category, order)

**Relationships**: None (independent entity)

---

### 7. Translation

**Description**: UI text translations for multilingual support (Dutch/English).

**Storage**: WPML/Polylang string translations stored in MySQL `wp_icl_strings` and `wp_icl_string_translations` tables (if using WPML), or theme/plugin `.po/.mo` files for gettext translations

**WordPress Implementation**:

**Approach 1: WPML String Translation**
- Register strings via `icl_register_string()` in theme/plugin
- Translate via WPML > String Translation admin interface
- Retrieve via `icl_t()` function in templates
```php
echo icl_t('bblisa-theme', 'nav.home', 'Home');
```

**Approach 2: WordPress Gettext (.po/.mo files)**
- Create `languages/bblisa-theme-nl_NL.po` and `languages/bblisa-theme-en_US.po`
- Use `__()`, `_e()`, `_x()` functions in templates
```php
echo __('Home', 'bblisa-theme');
```

**Recommended**: WPML string translation for UI elements, Polylang for content. Both store translations in database with fallback to English.

**Database Tables** (WPML):
- `wp_icl_strings`: Registered translation strings
- `wp_icl_string_translations`: Translated values per language

---

## Entity Relationships

```
Apartment (1) ────< has many >──── (N) Availability Period [via Channel Manager API]
    │
    └──< referenced by >──── Booking Request [transient, sent via email]

Event [WordPress custom post type, independent]

FAQ Item [WordPress custom post type, independent]

Contact Message [transient, sent via email]

Translation [WPML/Polylang database tables or .po/.mo files]

WordPress Media Library ────< attached to >──── Apartment [featured image + gallery]
```

---

## Data Validation Summary

### Server-Side Validation (PHP)

All form submissions must pass server-side validation:

```php
class FormValidator {
    public function validateBooking($data) {
        // Name: 2-100 characters
        // Email: valid format
        // Phone: basic format check
        // Dates: valid format, check_out > check_in > today
        // Apartment: exists (1-2)
        // Guests: within apartment capacity
        // Check availability via API
    }
    
    public function validateContact($data) {
        // Name: 2-100 characters
        // Email: valid format
        // Message: 10-2000 characters
    }
}
```

### Client-Side Validation (JavaScript)

Provides instant feedback but never trusted alone:
- Real-time field validation on blur
- Submit button disabled until valid
- Clear error messages in user's language

---

## State Transitions

### Booking Request Lifecycle

1. **Draft** - User filling out form
2. **Validating** - Client-side validation checks
3. **Submitting** - AJAX POST to server
4. **Server Validation** - PHP validates + checks API
5. **Sending Email** - PHPMailer sends to owner
6. **Complete** - User sees confirmation
7. **Error** - Any failure shows appropriate message

```
[Draft] → [Validating] → [Submitting] → [Server Validation] → [Sending Email] → [Complete]
                                ↓                    ↓                 ↓
                             [Error] ←──────────────────────────────
```

---

## Data Access Patterns

### Frontend → Backend API

1. **Get Availability**
   ```javascript
   fetch(`/api/availability.php?apartment_id=1&month=2025-01`)
     .then(response => response.json())
     .then(data => renderCalendar(data.dates));
   ```

2. **Submit Booking**
   ```javascript
   fetch('/api/booking-submit.php', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(formData)
   });
   ```

### Backend → Channel Manager API

```php
$client = new ChannelManagerClient($config);
$availability = $client->getAvailability($apartmentId, $month);
// Returns cached data if fresh, otherwise queries API
```

---

## Performance Considerations

### Caching Strategy

| Data Type | Cache Duration | Invalidation | Implementation |
|-----------|----------------|--------------|----------------|
| Availability | 15 minutes | TTL | WordPress Transients API (`set_transient()`) |
| Apartment details | N/A (WordPress cache) | Post update hook | W3 Total Cache / WP Super Cache |
| Events | N/A (WordPress cache) | Post update hook | W3 Total Cache / WP Super Cache |
| FAQ | N/A (WordPress cache) | Post update hook | W3 Total Cache / WP Super Cache |
| Translations | N/A (WPML cache) | Translation update | WPML built-in cache |

**Note**: WordPress caching plugins (W3 Total Cache, WP Super Cache) automatically handle page/object caching. Only Channel Manager API responses need custom transient caching.

### Optimization

- **Lazy load apartment photos**: Only load visible/next images
- **Preload next month availability**: When viewing calendar
- **Debounce API calls**: Rate limit month navigation
- **SessionStorage**: Cache API responses client-side per session

---

**Data Model Complete**: All entities defined with attributes, validation rules, and relationships documented.
