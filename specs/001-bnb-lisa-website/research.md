# Research: B&B Lisa Website

**Feature**: 001-bnb-lisa-website  
**Date**: December 23, 2025  
**Status**: Complete

## Overview

This document captures research findings and technology decisions for building the B&B Lisa multilingual website with Channel Manager API integration, hosted on strato.nl.

## Hosting Platform Analysis: Strato.nl

### Programming Language Support Research

**Strato.nl Typical Shared Hosting Features**:
- ✅ PHP 7.4, 8.0, 8.1, 8.2+ (fully supported, widely used)
- ⚠️ Python CGI (limited support, not recommended for web apps)
- ❌ Python WSGI/FastCGI (not available on shared hosting)
- ❌ Node.js (not supported on standard shared hosting)
- ✅ Perl CGI (supported but dated)

**Python on Shared Hosting Limitations**:
1. **CGI only**: Python runs via CGI, not WSGI/ASGI (poor performance)
2. **No pip/virtualenv**: Cannot install packages easily
3. **Limited libraries**: Only system Python libraries available
4. **No long-running processes**: Each request spawns new Python process
5. **Slow startup**: CGI mode has significant overhead per request
6. **No framework support**: Flask/Django require WSGI, not available

**PHP Advantages on Strato.nl**:
1. **Native support**: Optimized FastCGI/FPM execution
2. **Composer**: Full package manager support
3. **Rich ecosystem**: PHPMailer, XML parsers, etc.
4. **Proven performance**: Designed for shared hosting environments
5. **Direct execution**: No CGI overhead
6. **Widespread documentation**: Extensive Strato.nl PHP documentation

**Decision: Use PHP 8.1+**

**Rationale**:
- Strato.nl optimized for PHP hosting
- Python CGI too limited for API integration requirements
- PHPMailer proven reliable for email delivery
- Better performance and resource efficiency on shared hosting
- Extensive hosting provider documentation and support
- No package installation limitations

**Python Considered But Rejected**:
- Would require CGI mode (too slow for API proxy)
- Cannot use Flask/FastAPI (requires WSGI)
- Limited library ecosystem without pip
- Poor fit for shared hosting architecture

---

## PHP Framework Evaluation

### Context
After selecting PHP, we need to decide between vanilla PHP or using a framework/CMS like WordPress, Laravel, or others.

### Decision: Use WordPress CMS

**Rationale**:
1. **Native Content Management**: Owner can update content without FTP/technical knowledge
2. **Plugin Ecosystem**: Extensive plugins for multilingual, forms, galleries, SEO
3. **Strato.nl Optimization**: WordPress optimized and well-documented on Strato.nl
4. **Admin Panel**: Built-in dashboard for managing apartments, events, FAQ, photos
5. **Theme System**: Responsive, accessible themes available
6. **Community Support**: Massive community, extensive documentation
7. **API Integration**: Custom plugin development for Channel Manager integration
8. **Proven at Scale**: Powers 40%+ of websites globally

**WordPress Advantages for B&B Lisa**:
- **Multilingual**: WPML or Polylang plugin (mature, well-supported)
- **Photo Galleries**: Built-in media library + gallery blocks/plugins
- **Forms**: Contact Form 7 / WPForms for booking and contact
- **Custom Post Types**: Create "Apartments" and "Events" as custom types
- **Caching**: W3 Total Cache / WP Super Cache for performance
- **SEO**: Yoast SEO for meta tags, sitemaps, OpenGraph
- **Security**: Regular updates, security plugins available
- **Backup**: Plugins for automated backups

**Alternatives Considered**:

**Vanilla PHP** (original plan):
- ❌ No admin panel (owner needs FTP for all updates)
- ❌ Manual content management (edit JSON files)
- ❌ More development time (build everything from scratch)
- ✅ Lightweight
- ✅ Full control
- **Verdict**: Rejected - maintenance burden too high for owner

**Laravel**:
- ❌ Requires Composer, command-line access
- ❌ Too heavy for shared hosting
- ❌ Complex setup and deployment
- ✅ Modern PHP framework
- **Verdict**: Rejected - overkill, hosting limitations

**CodeIgniter / Slim**:
- ✅ Lightweight frameworks
- ❌ Still requires custom admin panel development
- ❌ Less plugin ecosystem than WordPress
- **Verdict**: Rejected - WordPress provides more out-of-box

**Implementation Approach with WordPress**:

1. **Core WordPress**: Base installation for content management
2. **Theme**: Custom child theme based on responsive starter theme
3. **Plugins**:
   - WPML or Polylang (multilingual)
   - Advanced Custom Fields (apartment metadata)
   - Contact Form 7 (forms)
   - Custom plugin for Channel Manager API integration
4. **Custom Post Types**:
   - Apartments (with custom fields for capacity, amenities, pricing)
   - Events (with date fields, categories)
   - FAQ (question/answer pairs)
5. **Custom Plugin**: "B&B Lisa Channel Manager" for API integration

**Performance Considerations**:
- Use caching plugin to reduce database queries
- Optimize WordPress (disable unused features)
- CDN for static assets
- Image optimization plugins
- Lazy loading for photos

**WordPress on Strato.nl**:
- ✅ One-click WordPress installation available
- ✅ Automatic updates supported
- ✅ PHP 8.1+ with MySQL database included
- ✅ HTTPS/SSL included
- ✅ Email functionality available
- ✅ Sufficient resources for small business site

---

## Channel Manager API Integration

### Context
The website needs to display real-time availability and pricing for 2 apartments. The Channel Manager API (documented in `ChannelManager API_XML.pdf`) provides this data.

### Decision: PHP Server-Side Proxy

**Rationale**:
1. **Security**: API credentials cannot be exposed in frontend JavaScript
2. **Compatibility**: Strato.nl shared hosting supports PHP 8.1+ natively
3. **Caching**: Server-side caching reduces redundant API calls
4. **Data Transformation**: Convert XML responses to JSON for frontend consumption

**Implementation Approach**:
- `ChannelManagerClient.php` class wraps API calls
- Caching layer stores responses for 15 minutes (configurable)
- Error handling with graceful degradation (show cached data on API failure)
- Rate limiting to respect API quotas

**Alternatives Rejected**:
- **Client-side AJAX**: Exposes credentials, CORS issues
- **Node.js backend**: Not supported on strato.nl shared hosting
- **Serverless functions**: Adds deployment complexity, not available on strato.nl

### API Response Caching Strategy

**Cache Duration**: 15 minutes for availability, 1 hour for apartment details  
**Cache Storage**: PHP session or simple file-based cache in `/cache/` directory  
**Cache Invalidation**: TTL-based, manual invalidation endpoint for owner

**Benefits**:
- Reduces API calls (cost and performance)
- Faster response times for users
- Graceful degradation if API is temporarily unavailable

---

## Multilingual Implementation (Dutch/English)

### Context
All content must be available in Dutch and English with user-selectable language preference that persists across pages.

### Decision: JSON-Based Translations + JavaScript

**Structure**:
```json
{
  "nl": {
    "nav.home": "Home",
    "nav.apartments": "Appartementen",
    "booking.title": "Reservering"
  },
  "en": {
    "nav.home": "Home",
    "nav.apartments": "Apartments",
    "booking.title": "Booking"
  }
}
```

**Implementation**:
1. HTML elements marked with `data-i18n="translation.key"`
2. JavaScript loads translations on page load
3. Language preference stored in localStorage + cookie
4. URL parameter `?lang=en` allows direct links
5. `<html lang="nl">` attribute updated on language switch

**Benefits**:
- No build step required
- Easy content updates (edit JSON file)
- SEO-friendly with proper `lang` attributes
- Minimal JavaScript (<100 lines)

**Alternatives Rejected**:
- **Separate HTML files per language**: 2× maintenance burden
- **Server-side rendering**: Adds complexity for minimal benefit
- **i18n frameworks**: Overkill for 2 languages, adds dependencies

---

## Photo Gallery/Carousel

### Context
Each apartment detail page needs an interactive photo gallery supporting keyboard navigation, touch gestures, and responsive design.

### Decision: Custom Vanilla JavaScript Carousel

**Features**:
- Previous/next navigation buttons
- Keyboard navigation (arrow keys, Escape)
- Touch/swipe gestures for mobile
- Thumbnail navigation
- Lazy loading for performance
- Full-screen mode

**Technical Approach**:
- CSS transforms for smooth animations
- IntersectionObserver for lazy loading
- Touch events with threshold detection
- ARIA labels for screen readers

**Size**: ~250 lines JavaScript, ~150 lines CSS

**Benefits**:
- Zero dependencies
- Full control over behavior
- Accessible by default
- Lightweight (<15KB combined)

**Alternatives Rejected**:
- **Swiper.js**: 45KB minified, features we don't need
- **Slick Carousel**: Requires jQuery (28KB)
- **Pure CSS**: Lacks programmatic control for accessibility

---

## Form Handling & Email Delivery

### Context
Booking and contact forms need reliable submission with email notifications to property owner.

### Decision: PHP Form Handlers + PHPMailer

**Why PHPMailer**:
1. Native PHP `mail()` often blocked on shared hosting
2. PHPMailer supports SMTP with authentication
3. Better deliverability and error handling
4. Template support for email formatting

**Security Measures**:
- CSRF tokens (session-based)
- Honeypot field for spam prevention
- Server-side validation (never trust client)
- Rate limiting (max 5 submissions per 15 minutes per IP)
- Input sanitization (htmlspecialchars, filter_var)

**Form Workflow**:
1. Client-side validation (instant feedback)
2. AJAX submission to PHP endpoint
3. Server-side validation
4. Email sent via PHPMailer/SMTP
5. JSON response to frontend
6. User confirmation message

**Benefits**:
- Reliable email delivery
- Security best practices
- Good UX with instant validation
- No external services required

**Alternatives Rejected**:
- **mailto: links**: Poor UX, unreliable
- **Third-party services (Formspree, Netlify Forms)**: Data privacy concerns, external dependency
- **Native mail()**: Unreliable on shared hosting

---

## Availability Calendar Display

### Context
Display monthly calendar showing available/booked dates with pricing for each apartment.

### Decision: Custom JavaScript Calendar Grid

**Layout**:
- CSS Grid for calendar structure (7 columns for weekdays)
- Each cell represents a day
- Color-coded: green (available), red (booked), gray (past)
- Hover tooltip shows price
- Month navigation buttons

**Data Flow**:
1. JavaScript fetches availability for current month
2. PHP endpoint queries Channel Manager API (or cache)
3. Calendar renders with data
4. Month navigation triggers new fetch

**Performance**:
- Preload next/previous month data
- Cache responses client-side (sessionStorage)
- Debounce rapid month changes

**Accessibility**:
- Table structure with proper headers
- ARIA labels for screen readers
- Keyboard navigation (arrow keys for month change)
- Skip link to bypass calendar if needed

**Benefits**:
- Lightweight custom solution
- Exactly matches requirements
- Full control over styling
- Mobile-responsive

**Alternatives Rejected**:
- **FullCalendar.js**: 60KB+, enterprise features we don't need
- **Date picker libraries**: Wrong use case (read-only display)
- **Server-rendered calendar**: Needs client-side interactivity

---

## Strato.nl Hosting Compatibility

### Environment Constraints
- **PHP Version**: 8.1+ available
- **Databases**: MySQL available but NOT needed for this project
- **Node.js**: NOT available on shared hosting
- **File System**: Read/write access to web root and one level above
- **.htaccess**: Apache mod_rewrite supported
- **HTTPS**: Included (Let's Encrypt)
- **SMTP**: Outbound connections allowed

### Deployment Strategy
1. **FTP/SFTP Upload**: Transfer files to web root
2. **Configuration**: Place `config.php` above web root or protect with .htaccess
3. **Permissions**: Ensure `/cache/` directory is writable (755)
4. **SSL**: Verify HTTPS is enabled (should be automatic)
5. **Testing**: Verify all endpoints work in production

### File Structure for Strato.nl
```
/kunden/[account]/[domain]/         (one level above web root)
├── config/
│   └── config.php                   (API credentials)
│
└── public_html/                     (web root - deploy here)
    ├── index.html
    ├── api/
    ├── assets/
    ├── data/
    └── .htaccess
```

---

## Performance Optimization

### Image Optimization
- **Format**: WebP with JPEG fallback
- **Sizes**: Multiple resolutions for responsive images (`srcset`)
- **Compression**: 85% quality for photos
- **Lazy Loading**: Native `loading="lazy"` attribute
- **Target**: <200KB per image

### Caching Strategy
- **Static Assets**: Browser cache 1 year (via .htaccess)
- **HTML Pages**: Browser cache 1 hour
- **API Responses**: Server cache 15 minutes
- **JSON Data**: Browser cache 1 day

### Code Minimization
- **CSS**: Minify production files (~50KB total)
- **JavaScript**: Minify production files (~30KB total)
- **HTML**: Minimal whitespace in production

### Target Metrics
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Time to Interactive**: <3.0s
- **Lighthouse Score**: >90

---

## Testing Strategy

### PHP Unit Tests (PHPUnit)
- `ChannelManagerClient`: API call mocking, error handling
- `FormValidator`: Input validation rules
- `EmailService`: Email formatting (without actual sending)
- **Target Coverage**: 80%+

### JavaScript Tests (Jest)
- `gallery.js`: Navigation, keyboard events, touch handling
- `booking-form.js`: Validation logic, AJAX error handling
- `availability.js`: Calendar rendering, date calculations
- **Target Coverage**: 80%+

### Manual Testing Checklist
- [ ] All forms submit successfully
- [ ] Language switching works on all pages
- [ ] Photo gallery navigable via keyboard
- [ ] Availability calendar displays correct data
- [ ] Mobile responsive on various screen sizes
- [ ] WCAG AA accessibility compliance
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)

### Production Verification
- [ ] HTTPS enabled and enforced
- [ ] API credentials not exposed
- [ ] Email delivery working
- [ ] Cache directory writable
- [ ] Error pages display correctly (404, 500)

---

## Security Considerations

### Input Validation
- Server-side validation on ALL form inputs
- Email validation: `filter_var($email, FILTER_VALIDATE_EMAIL)`
- Phone validation: regex pattern matching
- Text sanitization: `htmlspecialchars()` for output

### CSRF Protection
- Session-based tokens for all form submissions
- Token verification on server before processing
- Token regeneration after successful submission

### API Credential Protection
- Config file above web root or .htaccess protected
- Never log sensitive data
- Use environment-specific config files

### Rate Limiting
- Max 5 form submissions per IP per 15 minutes
- Track in session or simple file-based storage
- Return 429 status code when limit exceeded

### Spam Prevention
- Honeypot field (hidden from users)
- Time-based submission check (reject if <3 seconds)
- Google reCAPTCHA v3 (optional future enhancement)

---

## Future Enhancements (Out of Current Scope)

### Potential Phase 2 Features
1. **Admin Panel**: Web interface for owner to update content without FTP
2. **Direct API Booking**: Submit bookings directly to Channel Manager API (if supported)
3. **Photo Upload Interface**: Owner can upload photos via web interface
4. **Analytics Dashboard**: Visitor statistics and booking trends
5. **Guest Reviews**: Optional review system for past guests
6. **Newsletter Signup**: Email list management
7. **Additional Languages**: French, German support
8. **Payment Integration**: Mollie or Stripe for deposits

### Technical Debt to Monitor
- Cache invalidation strategy (currently time-based only)
- Error logging system (currently basic PHP error_log)
- Monitoring/alerting for API failures
- Automated testing in deployment pipeline

---

## References

- Channel Manager API Documentation: `docs/ChannelManager API_XML.pdf`
- Strato.nl PHP Documentation: https://www.strato.nl/faq/
- PHPMailer: https://github.com/PHPMailer/PHPMailer
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- PHP Best Practices: https://www.php-fig.org/

---

**Research Complete**: All technology decisions documented and justified. Ready for Phase 1 (Design & Contracts).
