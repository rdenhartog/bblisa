# Developer Quickstart: B&B Lisa Website (WordPress)

**Feature**: B&B Lisa multilingual bed & breakfast website  
**Branch**: `001-bnb-lisa-website`  
**Date**: December 23, 2025  
**Framework**: WordPress 6.4+ with custom theme and plugin

## Prerequisites

- **WordPress**: Version 6.4+ (install via Strato.nl one-click installer or local environment)
- **PHP**: 8.4+ (included with WordPress hosting)
- **MySQL**: 5.7+ or MariaDB 10.3+ (included with WordPress hosting)
- **Local Development**: MAMP, XAMPP, Local by Flywheel, or similar WordPress environment
- **Text Editor**: VS Code, PHPStorm, or similar
- **FTP Client**: FileZilla or similar (for deployment to strato.nl)
- **Git**: For version control of custom theme and plugin

## Initial Setup

### 1. Local WordPress Installation

**Option A: Using Local by Flywheel (Recommended)**
```bash
# Download and install Local by Flywheel from localwp.com
# Create new site: "bblisa-local"
# PHP 8.1+, MySQL 5.7+
```

**Option B: Using MAMP/XAMPP**
```bash
# Install MAMP/XAMPP
# Download WordPress from wordpress.org
# Extract to htdocs/bblisa
# Create database "bblisa_db"
# Run WordPress installer at http://localhost:8888/bblisa
```

### 2. Install Required Plugins

Via WordPress Admin Dashboard:
1. Navigate to **Plugins > Add New**
2. Search and install:
   - **WPML** (Multilingual) or **Polylang** (free alternative)
   - **Contact Form 7** or **WPForms Lite**
   - **Advanced Custom Fields** (for apartment metadata)
   - **Yoast SEO** or **Rank Math** (SEO)
   - **W3 Total Cache** or **WP Super Cache** (performance)

### 3. Install Custom Theme

```bash
# Clone or create custom theme
cd wp-content/themes/
mkdir bblisa-theme
cd bblisa-theme

# Create basic theme files
touch style.css functions.php index.php header.php footer.php
```

**style.css** (required WordPress header):
```css
/*
Theme Name: B&B Lisa Theme
Theme URI: https://bblisa.nl
Description: Custom theme for B&B Lisa bed & breakfast
Version: 1.0
Author: Your Name
Text Domain: bblisa
*/
```

Activate theme in **WordPress Admin > Appearance > Themes**

### 4. Install Custom Plugin

```bash
# Create custom plugin for Channel Manager integration
cd wp-content/plugins/
mkdir bblisa-channel-manager
cd bblisa-channel-manager

# Create plugin file
touch bblisa-channel-manager.php
```

**bblisa-channel-manager.php** (plugin header):
```php
<?php
/*
Plugin Name: B&B Lisa Channel Manager
Description: Integrates Channel Manager API for availability and bookings
Version: 1.0
Author: Your Name
*/

// Plugin code will go here
```

Activate plugin in **WordPress Admin > Plugins**

### 5. Configure Custom Post Types

Add to custom plugin or theme `functions.php`:

```php
// Register Apartments custom post type
function bblisa_register_apartments() {
    register_post_type('apartment', [
        'labels' => [
            'name' => 'Apartments',
            'singular_name' => 'Apartment'
        ],
        'public' => true,
        'has_archive' => true,
        'supports' => ['title', 'editor', 'thumbnail', 'custom-fields'],
        'menu_icon' => 'dashicons-building'
    ]);
}
add_action('init', 'bblisa_register_apartments');

// Register Events custom post type
function bblisa_register_events() {
    register_post_type('event', [
        'labels' => [
            'name' => 'Events',
            'singular_name' => 'Event'
        ],
        'public' => true,
        'has_archive' => true,
        'supports' => ['title', 'editor', 'custom-fields'],
        'menu_icon' => 'dashicons-calendar'
    ]);
}
add_action('init', 'bblisa_register_events');
```

### 6. Configure Channel Manager API

In custom plugin, add settings page:
1. Navigate to **Settings > B&B Lisa Channel Manager**
2. Enter API credentials:
   - API Endpoint URL
   - API Username/Key
   - API Password/Secret
3. Configure caching (recommended: 15 minutes for availability data)

## Local Development

### Running Locally

```bash
# If using Local by Flywheel: Start site from Local app
# If using MAMP/XAMPP: Start servers and visit:
http://localhost:8888/bblisa  # Or your configured port
```

### WordPress Admin Access

```
URL: http://localhost:8888/bblisa/wp-admin
Username: (set during installation)
Password: (set during installation)
```

### Viewing Frontend

```
Homepage: http://localhost:8888/bblisa
Apartments: http://localhost:8888/bblisa/apartments/
Events: http://localhost:8888/bblisa/events/
```

## Content Management

### Adding Apartments

1. Go to **Apartments > Add New** in WordPress admin
2. Enter apartment title (e.g., "Apartment 1")
3. Add description in editor
4. Set featured image (main photo)
5. Add custom fields (using ACF):
   - Capacity (number)
   - Bedrooms (number)
   - Amenities (repeater: name, icon)
   - Base Price (number)
6. Create gallery in content area using Gutenberg gallery block
7. Translate using WPML/Polylang translation interface
8. Publish

### Adding Events

1. Go to **Events > Add New**
2. Enter event title
3. Add event description
4. Set custom fields:
   - Event Date (date picker)
   - Event URL (text)
   - Category (local festival, market, etc.)
   - Is Default (checkbox - shows when no upcoming events)
5. Translate to Dutch/English
6. Publish

### Managing FAQ

Create FAQ using:
- **Option A**: Custom post type "FAQ" (similar to Events)
- **Option B**: Page with FAQ schema blocks
- Add categories for filtering (general, booking, amenities, etc.)

### Managing Translations

Using WPML:
1. Edit any post/page
2. Click language flag icon in sidebar
3. Add translation or duplicate and translate
4. Save

Using Polylang:
1. Edit post/page
2. Use language switcher in post editor
3. Create translated version
4. Link translations

## Testing

### Manual Testing Checklist

- [ ] All pages render correctly in both languages (Dutch/English)
- [ ] Language switcher works on all pages
- [ ] Photo galleries display and navigate correctly
- [ ] Contact form submits successfully and sends email
- [ ] Booking form validates input and sends email
- [ ] Availability calendar displays data from Channel Manager API
- [ ] Custom post types (Apartments, Events) display correctly
- [ ] Responsive design works on mobile, tablet, desktop
- [ ] All images have alt text
- [ ] Forms accessible via keyboard
- [ ] SEO meta tags present on all pages

### Plugin Testing

```bash
# For custom plugin unit tests
cd wp-content/plugins/bblisa-channel-manager/tests/
phpunit test-api-client.php
```

### Performance Testing

- Test page load speed: <3s on 3G
- Check database queries (use Query Monitor plugin)
- Verify caching is working (check WordPress transients)

## Deployment to Strato.nl

### Option A: One-Click WordPress Installer (Recommended)

1. Log into Strato.nl control panel
2. Navigate to **WordPress Installation**
3. Follow one-click installer wizard
4. Note database credentials (saved automatically)
5. Access WordPress admin at `https://yourdomain.nl/wp-admin`
6. Install plugins and upload theme/plugin files via FTP

### Option B: Manual Installation via FTP

#### Step 1: Export Local Database

```bash
# Using Local by Flywheel: Database > Export
# Or via phpMyAdmin: Export > SQL format
# Save as: bblisa-db-export.sql
```

#### Step 2: Upload Files via FTP

```bash
# Using FileZilla or similar FTP client
Host: ftp.yourdomain.nl
Username: (from strato.nl)
Password: (from strato.nl)
Port: 21

# Upload directories:
/wp-content/themes/bblisa-theme/
/wp-content/plugins/bblisa-channel-manager/
# WordPress core and other plugins already exist from one-click install
```

#### Step 3: Import Database

1. Access phpMyAdmin via Strato.nl control panel
2. Select WordPress database
3. Click **Import** tab
4. Upload `bblisa-db-export.sql`
5. Click **Go**

#### Step 4: Update Site URLs

```sql
# In phpMyAdmin, run SQL query:
UPDATE wp_options 
SET option_value = 'https://yourdomain.nl' 
WHERE option_name IN ('siteurl', 'home');
```

#### Step 5: Update wp-config.php

```php
# Already configured by one-click installer, verify:
define('DB_NAME', 'your_database_name');
define('DB_USER', 'your_database_user');
define('DB_PASSWORD', 'your_database_password');
define('DB_HOST', 'localhost');
```

### Post-Deployment Checklist

- [ ] Visit `https://yourdomain.nl` - homepage loads
- [ ] Test `https://yourdomain.nl/wp-admin` - admin login works
- [ ] Navigate to **Settings > Permalinks** - click Save (refresh rewrite rules)
- [ ] Test all pages in both languages
- [ ] Submit test contact form - verify email received
- [ ] Check availability calendar loads data
- [ ] Enable caching plugin (W3 Total Cache settings)
- [ ] Install SSL certificate (usually automatic with Strato.nl)
- [ ] Test mobile responsiveness
- [ ] Submit site to Google Search Console
- [ ] Configure WordPress automated backups (UpdraftPlus plugin)

## Troubleshooting

### "Page Not Found" (404 errors)
**Solution**: Go to **Settings > Permalinks** in WordPress admin and click **Save Changes** to regenerate .htaccess rules.

### Images Not Displaying After Migration
**Solution**: Install "Better Search Replace" plugin. Search `http://localhost:8888` and replace with `https://yourdomain.nl` in database.

### Forms Not Sending Email
**Solution**: 
1. Install "WP Mail SMTP" plugin
2. Configure with Strato.nl SMTP settings (from hosting documentation)
3. Send test email from plugin settings

### White Screen of Death (WSOD)
**Solution**:
1. Connect via FTP
2. Rename `wp-content/plugins/bblisa-channel-manager/` to deactivate custom plugin
3. Check PHP error logs in Strato.nl control panel
4. Fix errors in plugin code
5. Rename plugin folder back to activate

### Slow Performance
**Solution**:
1. Activate W3 Total Cache or WP Super Cache
2. Enable page caching, browser caching, object caching
3. Optimize images using Smush or EWWW Image Optimizer plugin
4. Limit WordPress revisions: add to wp-config.php:
   ```php
   define('WP_POST_REVISIONS', 3);
   ```
5. Use WordPress transients for Channel Manager API caching (15-30 min)

### Channel Manager API Not Connecting
**Solution**:
1. Verify API credentials in plugin settings
2. Check PHP cURL extension is enabled (should be by default)
3. Test API endpoint manually using Postman or similar
4. Check PHP error logs for connection errors
5. Verify Strato.nl firewall not blocking outbound API calls

## Maintenance Tasks

### Regular Updates
- **Weekly**: Check WordPress admin for core, theme, and plugin updates
- **Monthly**: Review and update Channel Manager API integration if needed
- **Quarterly**: Review and update content (apartments, events, FAQ)

### Backup Strategy
1. Install UpdraftPlus or BackupBuddy plugin
2. Configure automated daily backups
3. Store backups in cloud (Dropbox, Google Drive)
4. Test restore process monthly

### Content Updates

**Updating Events**:
1. Log into WordPress admin
2. Navigate to **Events**
3. Add new events or edit/delete old ones
4. System will automatically show default events if no upcoming events

**Updating Apartment Details**:
1. Edit apartment post
2. Update description, pricing, amenities in custom fields
3. Add/remove photos from gallery block
4. Update translations if needed

**Updating FAQ**:
1. Edit FAQ posts/page
2. Add/remove questions
3. Update translations

### Performance Monitoring
- Use Query Monitor plugin to track database queries
- Enable WordPress debugging in local environment (not production)
- Monitor page load times with GTmetrix or Google PageSpeed Insights

## Additional Resources

- WordPress Codex: https://codex.wordpress.org/
- WPML Documentation: https://wpml.org/documentation/
- Polylang Documentation: https://polylang.pro/documentation/
- Contact Form 7 Docs: https://contactform7.com/docs/
- Channel Manager API: See `docs/ChannelManager API_XML.pdf` in project root

## Support

For technical issues:
1. Check WordPress support forums
2. Review plugin documentation
3. Check PHP error logs in Strato.nl control panel
4. Contact Strato.nl support for hosting-related issues
