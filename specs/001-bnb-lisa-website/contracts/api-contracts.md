# API Contracts: B&B Lisa Website

**Feature**: 001-bnb-lisa-website  
**Date**: December 23, 2025

## Overview

This document defines the API contracts between the frontend (JavaScript) and backend (PHP) components, as well as the backend's integration with the external Channel Manager API.

---

## Frontend ↔ Backend Contracts

### 1. GET /api/availability.php

**Purpose**: Retrieve availability and pricing data for an apartment for a specific month.

**Request**:
```http
GET /api/availability.php?apartment_id=1&month=2025-01 HTTP/1.1
Host: bblisa.example.com
Accept: application/json
```

**Query Parameters**:
| Parameter | Type | Required | Validation | Description |
|-----------|------|----------|------------|-------------|
| `apartment_id` | integer | Yes | 1-2 | Apartment identifier |
| `month` | string | Yes | YYYY-MM format | Month to retrieve |

**Success Response** (200 OK):
```json
{
  "success": true,
  "apartment_id": 1,
  "month": "2025-01",
  "dates": [
    {
      "date": "2025-01-01",
      "status": "available",
      "price": 120.00,
      "min_stay": 2
    },
    {
      "date": "2025-01-02",
      "status": "booked",
      "price": 120.00,
      "min_stay": 2
    }
  ],
  "cached": true,
  "cached_at": "2025-01-10T14:30:00Z"
}
```

**Error Responses**:

400 Bad Request - Invalid parameters:
```json
{
  "success": false,
  "error": "invalid_parameters",
  "message": "Invalid apartment_id or month format"
}
```

500 Internal Server Error - API failure:
```json
{
  "success": false,
  "error": "api_error",
  "message": "Unable to retrieve availability data",
  "cached": true,
  "cached_at": "2025-01-09T10:00:00Z",
  "dates": []
}
```

**Caching**:
- Response cached for 15 minutes
- `cached` flag indicates if data is from cache
- On API failure, return stale cache if available

---

### 2. POST /api/booking-submit.php

**Purpose**: Submit a booking request from a guest.

**Request**:
```http
POST /api/booking-submit.php HTTP/1.1
Host: bblisa.example.com
Content-Type: application/json
Accept: application/json

{
  "name": "Jan Jansen",
  "email": "jan@example.com",
  "phone": "+31612345678",
  "apartment_id": 1,
  "check_in": "2025-02-15",
  "check_out": "2025-02-18",
  "guests": 2,
  "message": "Late arrival, please arrange key pickup",
  "language": "nl",
  "csrf_token": "abc123..."
}
```

**Request Body**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | string | Yes | 2-100 chars | Guest name |
| `email` | string | Yes | Valid email | Guest email |
| `phone` | string | Yes | 10-20 chars | Guest phone |
| `apartment_id` | integer | Yes | 1-2 | Selected apartment |
| `check_in` | string | Yes | YYYY-MM-DD, future | Check-in date |
| `check_out` | string | Yes | YYYY-MM-DD, after check_in | Check-out date |
| `guests` | integer | Yes | 1-6 | Number of guests |
| `message` | string | No | Max 1000 chars | Optional message |
| `language` | string | Yes | "nl" \| "en" | User language |
| `csrf_token` | string | Yes | Valid session token | CSRF protection |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Booking request received successfully",
  "booking_id": "BR-20250110-143045",
  "confirmation": {
    "apartment": "Appartement Zonnig",
    "check_in": "2025-02-15",
    "check_out": "2025-02-18",
    "nights": 3,
    "guests": 2
  }
}
```

**Error Responses**:

400 Bad Request - Validation failure:
```json
{
  "success": false,
  "error": "validation_error",
  "message": "Invalid form data",
  "errors": {
    "email": "Invalid email format",
    "check_in": "Check-in date must be in the future"
  }
}
```

409 Conflict - Dates unavailable:
```json
{
  "success": false,
  "error": "dates_unavailable",
  "message": "Selected dates are not available",
  "unavailable_dates": ["2025-02-16", "2025-02-17"]
}
```

403 Forbidden - CSRF token invalid:
```json
{
  "success": false,
  "error": "csrf_invalid",
  "message": "Security token is invalid or expired"
}
```

429 Too Many Requests - Rate limit exceeded:
```json
{
  "success": false,
  "error": "rate_limit_exceeded",
  "message": "Too many requests. Please try again later.",
  "retry_after": 900
}
```

500 Internal Server Error - Email sending failure:
```json
{
  "success": false,
  "error": "email_error",
  "message": "Booking received but confirmation email could not be sent"
}
```

---

### 3. POST /api/contact-submit.php

**Purpose**: Submit a contact form message.

**Request**:
```http
POST /api/contact-submit.php HTTP/1.1
Host: bblisa.example.com
Content-Type: application/json
Accept: application/json

{
  "name": "Marie Dubois",
  "email": "marie@example.com",
  "phone": "",
  "subject": "Question about parking",
  "message": "Do you have parking for a larger vehicle?",
  "language": "en",
  "csrf_token": "abc123..."
}
```

**Request Body**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | string | Yes | 2-100 chars | Sender name |
| `email` | string | Yes | Valid email | Sender email |
| `phone` | string | No | 10-20 chars | Optional phone |
| `subject` | string | No | Max 200 chars | Optional subject |
| `message` | string | Yes | 10-2000 chars | Message content |
| `language` | string | Yes | "nl" \| "en" | User language |
| `csrf_token` | string | Yes | Valid session token | CSRF protection |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Your message has been sent successfully",
  "message_id": "MSG-20250110-144530"
}
```

**Error Responses**: (Same structure as booking endpoint)

---

### 4. GET /api/csrf-token.php

**Purpose**: Generate a CSRF token for form submissions.

**Request**:
```http
GET /api/csrf-token.php HTTP/1.1
Host: bblisa.example.com
Accept: application/json
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "token": "a1b2c3d4e5f6...",
  "expires_in": 3600
}
```

**Usage**: Frontend calls this endpoint before displaying forms, includes token in POST requests.

---

## Backend ↔ Channel Manager API Contract

### API Overview

**Base URL**: As specified in Channel Manager API_XML.pdf  
**Authentication**: API key + secret (configured in `config/config.php`)  
**Protocol**: HTTPS with XML request/response  
**Rate Limits**: TBD (document specific limits)

---

### 1. Get Availability Request

**PHP Implementation** (wrapper):
```php
class ChannelManagerClient {
    public function getAvailability(int $apartmentId, string $month): array {
        // Build XML request
        // Send via cURL
        // Parse XML response
        // Transform to JSON structure
        // Cache result
        // Return standardized array
    }
}
```

**XML Request** (example structure - refer to API_XML.pdf for actual format):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<request>
    <authentication>
        <api_key>...</api_key>
        <signature>...</signature>
    </authentication>
    <query>
        <property_id>...</property_id>
        <unit_id>{apartmentId}</unit_id>
        <date_from>{month-01}</date_from>
        <date_to>{month-end}</date_to>
    </query>
</request>
```

**XML Response** (example - refer to API_XML.pdf):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<response>
    <status>success</status>
    <availability>
        <unit id="1">
            <date value="2025-01-01" status="available" price="120.00" min_stay="2"/>
            <date value="2025-01-02" status="booked" price="120.00" min_stay="2"/>
            ...
        </unit>
    </availability>
</response>
```

**Transformed Output** (to frontend):
```json
{
  "apartment_id": 1,
  "month": "2025-01",
  "dates": [
    { "date": "2025-01-01", "status": "available", "price": 120.00, "min_stay": 2 },
    { "date": "2025-01-02", "status": "booked", "price": 120.00, "min_stay": 2 }
  ]
}
```

---

### 2. Error Handling

**API Error Responses**:
```xml
<response>
    <status>error</status>
    <error_code>AUTH_FAILED</error_code>
    <error_message>Invalid API credentials</error_message>
</response>
```

**PHP Error Translation**:
```php
switch ($errorCode) {
    case 'AUTH_FAILED':
        throw new ApiAuthException('API authentication failed');
    case 'INVALID_UNIT':
        throw new ApiValidationException('Invalid apartment ID');
    case 'RATE_LIMIT':
        throw new ApiRateLimitException('API rate limit exceeded');
    default:
        throw new ApiException('Unknown API error: ' . $errorCode);
}
```

**Graceful Degradation**:
- On API failure, return cached data (if available)
- Set `cached: true` flag in response
- Log error for admin review
- User sees availability from last successful fetch

---

## Frontend JavaScript API Client

**Usage Example**:
```javascript
// Get availability
const availability = await apiClient.getAvailability(apartmentId, month);

// Submit booking
try {
    const response = await apiClient.submitBooking(formData);
    showSuccess(response.message);
} catch (error) {
    if (error.type === 'validation_error') {
        showValidationErrors(error.errors);
    } else if (error.type === 'dates_unavailable') {
        showUnavailableDates(error.unavailable_dates);
    } else {
        showGenericError(error.message);
    }
}
```

**Implementation**:
```javascript
class ApiClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.csrfToken = null;
    }

    async getCsrfToken() {
        const response = await fetch(`${this.baseUrl}/api/csrf-token.php`);
        const data = await response.json();
        this.csrfToken = data.token;
        return this.csrfToken;
    }

    async getAvailability(apartmentId, month) {
        const response = await fetch(
            `${this.baseUrl}/api/availability.php?apartment_id=${apartmentId}&month=${month}`
        );
        
        if (!response.ok) {
            throw new ApiError('Failed to fetch availability');
        }
        
        return await response.json();
    }

    async submitBooking(data) {
        if (!this.csrfToken) {
            await this.getCsrfToken();
        }

        const response = await fetch(`${this.baseUrl}/api/booking-submit.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...data,
                csrf_token: this.csrfToken
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            const error = new ApiError(result.message || 'Request failed');
            error.type = result.error;
            error.errors = result.errors;
            error.unavailable_dates = result.unavailable_dates;
            throw error;
        }

        return result;
    }
}

class ApiError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ApiError';
    }
}
```

---

## Security Considerations

### CSRF Protection
- All POST endpoints require valid CSRF token
- Tokens generated per-session, expire after 1 hour
- Token validation before processing any form

### Input Sanitization
- All inputs sanitized with `htmlspecialchars()` for display
- Email validation with `filter_var()`
- Date validation with strict format checking
- SQL injection not applicable (no database, but principle applied to XML generation)

### Rate Limiting
- Max 5 form submissions per IP per 15 minutes
- Track in session or simple file-based counter
- Return 429 status when exceeded

### API Credential Protection
- Channel Manager credentials stored in `config/config.php`
- Config file placed above web root or protected by .htaccess
- Never logged or exposed in error messages
- API calls only from server-side PHP

---

## Versioning

**API Version**: 1.0  
**Date**: December 23, 2025

**Breaking Changes**: None yet (initial version)

**Future Considerations**:
- API version header for future compatibility
- Deprecation notices for changed endpoints
- Backward compatibility for 6 months minimum

---

**Contracts Complete**: All API endpoints documented with request/response formats, error handling, and security measures.
