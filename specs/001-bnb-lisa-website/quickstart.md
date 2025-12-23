# Quickstart Guide: B&B Lisa Website

**Feature**: 001-bnb-lisa-website  
**Date**: December 23, 2025

## Overview

This guide provides step-by-step instructions for setting up, developing, testing, and deploying the B&B Lisa website.

---

## Prerequisites

### Local Development

**Required**:
- PHP 8.1 or higher
- Composer (PHP package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code, PHPStorm, etc.)
- Git

**Optional**:
- Node.js 18+ (for JavaScript testing with Jest)
- SFTP client (FileZilla, Cyberduck) for deployment

### Strato.nl Hosting

**Verify your hosting account has**:
- PHP 8.1+ support
- HTTPS enabled
- SFTP/FTP access
- Email sending capability (SMTP)

---

## Initial Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-org/bblisa.git
cd bblisa
```

### 2. Install PHP Dependencies

```bash
composer install
```

This installs:
- PHPMailer (email sending)
- PHPUnit (testing framework)

### 3. Install JavaScript Dependencies (Optional - for testing)

```bash
npm install
```

This installs:
- Jest (JavaScript testing)

### 4. Configure Environment

#### Create config file

```bash
cp config/config.sample.php config/config.php
```

#### Edit `config/config.php`

```php
<?php
return [
    // Channel Manager API credentials
    'channel_manager' => [
        'api_url' => 'https://api.channelmanager.example.com',
        'api_key' => 'your_api_key_here',
        'api_secret' => 'your_api_secret_here',
        'property_id' => 'your_property_id',
    ],

    // Email configuration
    'email' => [
        'smtp_host' => 'smtp.strato.com',
        'smtp_port' => 465,
        'smtp_secure' => 'ssl',
        'smtp_username' => 'your-email@your-domain.com',
        'smtp_password' => 'your_smtp_password',
        'from_email' => 'info@bblisa.nl',
        'from_name' => 'B&B Lisa',
        'owner_email' => 'owner@bblisa.nl',
    ],

    // Application settings
    'app' => [
        'base_url' => 'http://localhost:8000', // Change for production
        'cache_ttl' => 900, // 15 minutes in seconds
        'rate_limit_max' => 5, // Max submissions per window
        'rate_limit_window' => 900, // 15 minutes in seconds
    ],
];
```

⚠️ **Important**: Never commit `config/config.php` to Git. It's included in `.gitignore`.

---

## Local Development

### Start Development Server

```bash
cd public
php -S localhost:8000
```

**Access the site**: http://localhost:8000

**Available pages**:
- http://localhost:8000/index.html (Landing)
- http://localhost:8000/apartments/apartment-1.html
- http://localhost:8000/apartments/apartment-2.html
- http://localhost:8000/availability.html
- http://localhost:8000/booking.html
- http://localhost:8000/faq.html
- http://localhost:8000/events.html
- http://localhost:8000/contact.html

### Project Structure Tour

```text
public/                      # Web-accessible files
├── index.html               # Landing page
├── api/                     # PHP backend endpoints
│   ├── availability.php     # Get availability from Channel Manager
│   ├── booking-submit.php   # Process booking form
│   └── contact-submit.php   # Process contact form
├── assets/
│   ├── css/                 # Stylesheets
│   ├── js/                  # JavaScript
│   └── images/              # Photos and graphics
└── data/                    # JSON content files
    ├── apartments.json      # Apartment details
    ├── faq.json             # FAQ content
    ├── events.json          # Events content
    └── translations.json    # UI translations

config/
└── config.php               # Configuration (not in Git)

tests/
├── php/                     # PHP unit tests
└── js/                      # JavaScript tests
```

---

## Content Management

### Adding/Editing Apartments

Edit `public/data/apartments.json`:

```json
{
  "apartments": [
    {
      "id": 1,
      "name": { "nl": "Appartement Zonnig", "en": "Sunny Apartment" },
      "description": {
        "nl": "Beschrijving in het Nederlands...",
        "en": "Description in English..."
      },
      "capacity": 4,
      "bedrooms": 2,
      "bathrooms": 1,
      "amenities": ["wifi", "kitchen", "parking"],
      "photos": [
        {
          "filename": "apartment-1-living.jpg",
          "alt": { "nl": "Woonkamer", "en": "Living room" },
          "order": 1
        }
      ],
      "base_price": 120.00
    }
  ]
}
```

### Adding Events

Edit `public/data/events.json`:

```json
{
  "events": [
    {
      "id": 1,
      "title": {
        "nl": "Naam evenement",
        "en": "Event name"
      },
      "description": {
        "nl": "Beschrijving...",
        "en": "Description..."
      },
      "location": "Location name",
      "start_date": "2025-07-15",
      "end_date": "2025-07-17",
      "category": "festival",
      "recurring": false,
      "is_default": false
    }
  ]
}
```

### Managing FAQ

Edit `public/data/faq.json`:

```json
{
  "faq": [
    {
      "id": 1,
      "question": {
        "nl": "Vraag in het Nederlands?",
        "en": "Question in English?"
      },
      "answer": {
        "nl": "Antwoord...",
        "en": "Answer..."
      },
      "category": "general",
      "order": 1
    }
  ]
}
```

### Uploading Photos

1. Place photos in `public/assets/images/apartments/apartment-{id}/`
2. Optimize images:
   - Format: WebP with JPEG fallback
   - Max size: 200KB
   - Recommended dimensions: 1200x800px
3. Update `apartments.json` with filename and alt text

---

## Testing

### Run PHP Unit Tests

```bash
./vendor/bin/phpunit
```

**Test coverage report**:
```bash
./vendor/bin/phpunit --coverage-html coverage/
```

View report: `coverage/index.html`

### Run JavaScript Tests (if installed)

```bash
npm test
```

**Watch mode** (for development):
```bash
npm test -- --watch
```

### Manual Testing Checklist

Before deploying:

- [ ] All pages load without errors
- [ ] Language switcher works (nl ↔ en)
- [ ] Photo galleries navigate correctly
- [ ] Availability calendar displays data
- [ ] Booking form validates inputs
- [ ] Booking form prevents unavailable dates
- [ ] Contact form sends emails
- [ ] All links work (internal and external)
- [ ] Mobile responsive (test on actual device)
- [ ] Accessibility (keyboard navigation, screen reader)
- [ ] Cross-browser (Chrome, Firefox, Safari, Edge)

---

## Deployment to Strato.nl

### Preparation

1. **Test locally first**: Complete manual testing checklist
2. **Update config**: Change `base_url` in config.php to production URL
3. **Verify HTTPS**: Ensure SSL certificate is active on strato.nl

### Deployment Steps

#### Option A: SFTP Upload (Recommended)

1. **Connect to Strato.nl via SFTP**
   - Host: your-domain.com
   - Username: (from Strato control panel)
   - Password: (from Strato control panel)
   - Port: 22 (SFTP) or 21 (FTP)

2. **Upload files**:
   ```
   Local: public/*
   Remote: /public_html/
   
   Local: config/config.php
   Remote: /config/config.php (one level above public_html)
   ```

3. **Set permissions** (if needed):
   - Directories: 755
   - PHP files: 644
   - `/cache/` directory: 755 (writable)

#### Option B: Git Deploy (if configured)

```bash
# Push to repository
git push origin main

# SSH into server (if available)
ssh user@your-domain.com
cd /path/to/site
git pull origin main
composer install --no-dev
```

### Post-Deployment Verification

1. **Visit live site**: https://your-domain.com
2. **Check all pages load**: Navigate through entire site
3. **Test forms**:
   - Submit a test booking (use your own email)
   - Submit a test contact message
   - Verify emails received
4. **Test API integration**:
   - View availability calendar
   - Verify data matches Channel Manager
5. **Check browser console**: No JavaScript errors
6. **Lighthouse audit**: Run in Chrome DevTools (target 90+ score)

---

## Common Issues & Solutions

### Issue: PHP errors visible on page

**Solution**: Edit `.htaccess` or `php.ini`:
```apache
# .htaccess
php_flag display_errors off
php_flag log_errors on
```

### Issue: Forms not sending emails

**Causes**:
1. SMTP credentials incorrect
2. SMTP port blocked
3. PHPMailer not installed

**Debug**:
```php
// In api/booking-submit.php, add temporarily:
$mail->SMTPDebug = 2; // Verbose debug output
```

### Issue: Availability not loading

**Checks**:
1. Channel Manager API credentials correct?
2. API endpoint reachable from server?
3. Check PHP error log: `tail -f /path/to/error.log`
4. Verify `/cache/` directory exists and is writable

### Issue: Language switching not working

**Checks**:
1. JavaScript console errors?
2. `translations.json` valid JSON format?
3. Browser localStorage enabled?
4. Check JavaScript file loaded: View page source

### Issue: Photos not displaying

**Checks**:
1. File paths correct in `apartments.json`?
2. Image files uploaded to server?
3. File permissions readable (644)?
4. Check browser network tab for 404 errors

---

## Maintenance

### Regular Tasks

**Weekly**:
- Review and respond to booking/contact emails
- Update events list if needed

**Monthly**:
- Verify availability sync with Channel Manager
- Check for broken links
- Review analytics (if configured)
- Update FAQ if common questions received

**Quarterly**:
- Update apartment descriptions/photos
- Review and update events for next 3 months
- Check for PHP/library updates
- Backup configuration and content files

### Updating Content

**Without FTP** (for technical users):
1. Edit JSON files locally
2. Commit to Git: `git commit -am "Update FAQ content"`
3. Deploy via Git or SFTP

**With FTP** (for non-technical users):
1. Download JSON file from server
2. Edit in text editor (maintain valid JSON format)
3. Upload back to server
4. Refresh website to see changes

### Monitoring

**Check regularly**:
- Email delivery working?
- API availability (Channel Manager uptime)
- Website uptime (use service like UptimeRobot)
- SSL certificate expiry (usually auto-renewed)

---

## Troubleshooting Commands

### Clear cache

```bash
# On server via SSH
rm -rf /path/to/cache/*
```

Or delete files in `/cache/` via SFTP.

### Check PHP version

```php
<?php
// Create info.php in public/ (remove after checking!)
phpinfo();
?>
```

Visit: https://your-domain.com/info.php

⚠️ **Remove this file after checking!**

### Test API connectivity

```bash
# From server SSH
curl -I https://api.channelmanager.example.com
```

Should return: `HTTP/1.1 200 OK` or similar.

### Verify email settings

```bash
# Check SMTP connection from server
telnet smtp.strato.com 465
```

Should connect. Press Ctrl+] then type `quit` to exit.

---

## Development Workflow

### Making Changes

1. **Create feature branch**:
   ```bash
   git checkout -b feature/new-amenity-icons
   ```

2. **Make changes**: Edit files locally

3. **Test locally**: Run dev server, verify changes

4. **Run tests**:
   ```bash
   composer test
   npm test
   ```

5. **Commit changes**:
   ```bash
   git add .
   git commit -m "Add new amenity icons for apartments"
   ```

6. **Push and deploy**:
   ```bash
   git push origin feature/new-amenity-icons
   # Create pull request, review, merge
   # Deploy to production
   ```

### Code Style

**PHP**: PSR-12 standard
```bash
# Install PHP_CodeSniffer
composer require --dev squizlabs/php_codesniffer

# Check code style
./vendor/bin/phpcs --standard=PSR12 api/
```

**JavaScript**: Standard.js style
```bash
# Install
npm install --save-dev standard

# Check
npm run lint
```

---

## Resources

### Documentation
- [PHP Manual](https://www.php.net/manual/)
- [PHPMailer GitHub](https://github.com/PHPMailer/PHPMailer)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Strato.nl FAQ](https://www.strato.nl/faq/)

### Tools
- [JSON Validator](https://jsonlint.com/) - Verify JSON files
- [WebP Converter](https://squoosh.app/) - Optimize images
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Performance audit

### Support
- Channel Manager API support: [from API documentation]
- Strato.nl support: https://www.strato.nl/faq/
- Project repository: https://github.com/your-org/bblisa

---

## Quick Reference

### Useful URLs

**Local Development**:
- Site: http://localhost:8000
- API test: http://localhost:8000/api/availability.php?apartment_id=1&month=2025-01

**Production**:
- Site: https://bblisa.nl
- Strato Control Panel: https://www.strato.nl/apps/CustomerService

### File Locations

**Content files**: `public/data/*.json`  
**Config**: `config/config.php`  
**Photos**: `public/assets/images/apartments/`  
**Logs**: Check Strato control panel or `/logs/` if configured  
**Cache**: `/cache/` (writable by PHP)

### Common Commands

```bash
# Start local server
php -S localhost:8000 -t public/

# Run tests
composer test

# Clear cache
rm -rf cache/*

# Deploy (SFTP)
# Use FileZilla or similar to upload public/ to /public_html/
```

---

**Quickstart Complete**: You should now be able to set up, develop, test, and deploy the B&B Lisa website!

For detailed technical information, see:
- [plan.md](plan.md) - Implementation plan
- [data-model.md](data-model.md) - Entity definitions
- [contracts/api-contracts.md](contracts/api-contracts.md) - API specifications
- [research.md](research.md) - Technology decisions
