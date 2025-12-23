# B&B Lisa Channel Manager Plugin - Testing

This directory contains PHPUnit tests for the B&B Lisa Channel Manager plugin.

## Requirements

Per constitution amendment 1.1.0, custom plugin code must achieve **80% test coverage minimum**.

## Local Test Setup

### Prerequisites

- PHP 8.1 or higher
- MySQL 5.7 or higher
- Composer
- SVN (for WordPress test library)

### Installation

1. Install the WordPress test suite:

```bash
cd wp-content/plugins/bblisa-channel-manager
bash bin/install-wp-tests.sh wordpress_test root 'yourpassword' localhost latest
```

**Parameters:**
- `wordpress_test` - Test database name (will be created)
- `root` - MySQL username
- `yourpassword` - MySQL password
- `localhost` - MySQL host
- `latest` - WordPress version to test against

2. Install PHPUnit via Composer (if not already installed):

```bash
composer require --dev phpunit/phpunit:^9.0
```

### Running Tests

Run all tests:
```bash
vendor/bin/phpunit
```

Run tests with coverage report:
```bash
vendor/bin/phpunit --coverage-text
```

Generate HTML coverage report:
```bash
vendor/bin/phpunit --coverage-html coverage-html
```

Run specific test file:
```bash
vendor/bin/phpunit tests/test-sample.php
```

## Test Organization

```
tests/
├── bootstrap.php           # Test environment setup
├── test-sample.php         # Sample tests (replace with real tests)
├── test-api-client.php     # TODO: Channel Manager API tests
├── test-availability.php   # TODO: Availability handler tests
├── test-booking.php        # TODO: Booking form tests
├── test-cache.php          # TODO: Caching tests
└── test-settings.php       # TODO: Settings tests
```

## Writing Tests

Each class in `includes/` should have a corresponding test class:

- `includes/class-api-client.php` → `tests/test-api-client.php`
- `includes/class-availability.php` → `tests/test-availability.php`
- `includes/class-booking.php` → `tests/test-booking.php`
- `includes/class-cache.php` → `tests/test-cache.php`
- `includes/class-settings.php` → `tests/test-settings.php`

### Test Class Template

```php
<?php
class Test_API_Client extends WP_UnitTestCase {
    
    public function setUp(): void {
        parent::setUp();
        // Setup code before each test
    }
    
    public function test_something() {
        // Arrange
        $expected = 'value';
        
        // Act
        $actual = some_function();
        
        // Assert
        $this->assertEquals( $expected, $actual );
    }
    
    public function tearDown(): void {
        // Cleanup after each test
        parent::tearDown();
    }
}
```

## Mocking External APIs

For Channel Manager API calls, use mocks to avoid hitting real API:

```php
public function test_api_call_with_mock() {
    // Mock the HTTP response
    add_filter( 'pre_http_request', function( $preempt, $args, $url ) {
        if ( strpos( $url, 'channel-manager-api.com' ) !== false ) {
            return array(
                'response' => array( 'code' => 200 ),
                'body' => '<xml>mocked response</xml>',
            );
        }
        return $preempt;
    }, 10, 3 );
    
    // Test your API client code
    $client = new BBLisa_API_Client();
    $result = $client->get_availability( 1, '2025-01' );
    
    $this->assertNotEmpty( $result );
}
```

## CI/CD Integration

Tests run automatically on every pull request via GitHub Actions:

- Tests must pass before PRs can be merged
- Coverage must be ≥80% for custom plugin code
- WordPress coding standards are checked (warnings only)

See `.github/workflows/test.yml` for CI configuration.

## Coverage Goals

Current coverage: **TODO: Add after first test run**

Target coverage: **≥80%** (constitution requirement)

### Coverage by Class

| Class | Coverage | Status |
|-------|----------|--------|
| class-api-client.php | TODO | ⚠️ Not tested |
| class-availability.php | TODO | ⚠️ Not tested |
| class-booking.php | TODO | ⚠️ Not tested |
| class-cache.php | TODO | ⚠️ Not tested |
| class-settings.php | TODO | ⚠️ Not tested |

**Next Steps:**
1. Implement test classes for each `includes/class-*.php` file
2. Run coverage report: `vendor/bin/phpunit --coverage-html coverage-html`
3. Open `coverage-html/index.html` in browser to view detailed coverage
4. Add tests for uncovered code until 80% threshold reached

## Troubleshooting

**Issue:** `Could not find wp-tests-config.php`
**Solution:** Run the install script: `bash bin/install-wp-tests.sh wordpress_test root password localhost latest`

**Issue:** `Connection refused` to MySQL
**Solution:** Ensure MySQL is running: `sudo service mysql start`

**Issue:** Tests fail with `Call to undefined function`
**Solution:** Check that bootstrap.php loads plugin correctly

**Issue:** Coverage below 80%
**Solution:** Add more test cases for uncovered code paths. Run with `--coverage-text` to see which lines need tests.

## Resources

- [WordPress Plugin Unit Tests](https://make.wordpress.org/core/handbook/testing/automated-testing/phpunit/)
- [PHPUnit Documentation](https://phpunit.de/documentation.html)
- [WP_UnitTestCase Reference](https://developer.wordpress.org/reference/classes/wp_unittestcase/)
