# SauceDemo Playwright Automation Framework

A comprehensive test automation framework built with Playwright for testing the SauceDemo e-commerce web application.

## Project Structure

```
playwright-learning/
├── src/
│   ├── config/
│   │   └── testData.ts          # Test data, constants, and selectors
│   ├── fixtures/
│   │   └── test.ts              # Custom Playwright fixtures
│   ├── pages/
│   │   ├── BasePage.ts          # Base page class with common methods
│   │   ├── LoginPage.ts         # Login page object
│   │   ├── InventoryPage.ts     # Products/Inventory page object
│   │   ├── CartPage.ts          # Shopping cart page object
│   │   └── CheckoutPage.ts      # Checkout page object
│   └── utils/
│       └── helpers.ts           # Utility functions and helpers
├── tests/
│   ├── example.spec.ts          # Example test file
│   ├── auth.spec.ts             # Authentication tests
│   ├── products.spec.ts         # Product/Inventory tests
│   ├── cart.spec.ts             # Shopping cart tests
│   └── checkout.spec.ts         # Checkout and order tests
├── playwright-report/           # HTML test reports
├── test-results/                # Test results (JSON, JUnit XML)
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Project dependencies and scripts
├── .env.example                 # Environment variables template
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Copy environment file:
```bash
cp .env.example .env
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run specific test suites
```bash
# Smoke tests only
npm run test:smoke

# Regression tests only
npm run test:regression

# Mobile tests only
npm run test:mobile

# Chrome browser only
npm run test:chrome

# Firefox browser only
npm run test:firefox

# WebKit browser only
npm run test:webkit
```

### View HTML test report
```bash
npm run test:report
```

## Test Coverage

### Authentication Tests (`auth.spec.ts`)
- ✅ Login with standard user
- ✅ Login with locked out user (error handling)
- ✅ Login with invalid password
- ✅ Login with empty credentials
- ✅ Login with different user types

### Product/Inventory Tests (`products.spec.ts`)
- ✅ Display all products
- ✅ Verify product names and prices
- ✅ Add single/multiple products to cart
- ✅ Remove products from cart
- ✅ Verify cart badge updates
- ✅ Navigate to product details

### Shopping Cart Tests (`cart.spec.ts`)
- ✅ View items in cart
- ✅ Verify added items
- ✅ Remove items from cart
- ✅ Continue shopping
- ✅ Proceed to checkout
- ✅ Handle empty cart
- ✅ Calculate total price

### Checkout & Order Tests (`checkout.spec.ts`)
- ✅ Fill checkout information
- ✅ Validate required fields
- ✅ Complete full order
- ✅ Multi-step checkout flow
- ✅ Cancel checkout
- ✅ Multiple item purchase
- ✅ User logout

## Page Object Model (POM)

The framework uses the Page Object Model pattern for maintainability:

### BasePage
Base class with common functionality:
- Navigation
- Element interactions
- Text retrieval
- Visibility checks
- Screenshots
- Navigation waits

### Page Objects
- **LoginPage**: Username/password entry, login validation
- **InventoryPage**: Product display, cart management, sorting
- **CartPage**: Cart viewing, item removal, checkout navigation
- **CheckoutPage**: Form filling, order completion, validation

## Test Fixtures

Custom fixtures are defined in `src/fixtures/test.ts`:
- `loginPage`: LoginPage instance
- `inventoryPage`: InventoryPage instance
- `cartPage`: CartPage instance
- `checkoutPage`: CheckoutPage instance
- `authenticatedUser`: Pre-authenticated user (logs in before test)

Usage:
```typescript
test('example test', async ({ authenticatedUser, inventoryPage }) => {
  // User is already logged in
  await inventoryPage.addProductToCartByName('Product Name');
});
```

## Test Tags

Tests are tagged for organization:
- `@smoke`: Critical happy path tests
- `@regression`: Extended test coverage
- `@mobile`: Mobile-specific tests

Run tests by tag:
```bash
npm test -- --grep @smoke
npm test -- --grep @regression
```

## Configuration

### playwright.config.ts
- Base URL: https://www.saucedemo.com/
- Timeout: 30 seconds
- Retry on CI: 2 retries
- Reporters: HTML, JUnit XML, JSON
- Screenshot: On failure only
- Video: On failure only
- Browsers: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari

### Test Data

Test data is centralized in `src/config/testData.ts`:
- User credentials
- Product names
- Element selectors
- Wait times

## Utilities

Helper functions in `src/utils/helpers.ts`:
- `generateRandomEmail()`: Generate random email
- `generateRandomString()`: Generate random string
- `delay()`: Wait for specific duration
- `retryAsync()`: Retry with exponential backoff
- `parsePriceToNumber()`: Convert price string to number
- `comparePrices()`: Compare two prices
- `getCurrentDate()`: Get current date
- `getTimestamp()`: Get timestamp for file naming

## Best Practices Implemented

1. **Page Object Model**: Separate page logic from tests
2. **Centralized Test Data**: All data in one place for easy maintenance
3. **Custom Fixtures**: Reusable test setup with Playwright fixtures
4. **Descriptive Test Names**: Clear test intent
5. **Test Tagging**: Categorize tests by type (@smoke, @regression)
6. **Error Handling**: Proper validation and error messages
7. **Configuration Management**: Centralized config file
8. **DRY Principle**: Reusable helper methods
9. **Explicit Waits**: Proper wait strategies
10. **Reporting**: Multiple report formats (HTML, XML, JSON)

## CI/CD Integration

The configuration is optimized for CI/CD pipelines:
- Detects CI environment via `process.env.CI`
- Single worker on CI
- Retries enabled on CI
- Parallel execution on local machines
- HTML reports for review
- JUnit XML for integration
- JSON reports for processing

## Debugging

### Debug Mode
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### UI Mode
```bash
npm run test:ui
```
Interactive mode to see tests run in real-time.

### Trace Viewer
Traces are collected on first retry:
```bash
npx playwright show-trace test-results/trace.zip
```

## Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.ts`
- Check internet connectivity
- Verify base URL is accessible

### Browser crashes
- Clear cache: `rm -rf ~/.cache/chromium`
- Update Playwright: `npm install -D @playwright/test@latest`
- Run with `--no-sandbox` flag

### Flaky tests
- Increase wait times in selectors
- Use `waitForNavigation()` for page loads
- Check for race conditions in test logic

## Documentation References

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test Guide](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [SauceDemo Application](https://www.saucedemo.com/)

## Contributing

When adding new tests:
1. Create new page objects in `src/pages/`
2. Add selectors to `src/config/testData.ts`
3. Create new test files in `tests/` directory
4. Follow existing naming conventions
5. Add appropriate tags (@smoke, @regression)
6. Update this README with test coverage

## License

ISC
