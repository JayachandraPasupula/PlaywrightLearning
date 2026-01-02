# Complete Playwright Automation Framework Guide

## 📋 Table of Contents
1. [Introduction](#introduction)
2. [Framework Structure](#framework-structure)
3. [Setup Instructions](#setup-instructions)
4. [Running Tests](#running-tests)
5. [Writing New Tests](#writing-new-tests)
6. [Page Objects](#page-objects)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

---

## Introduction

This is a professional-grade Playwright automation framework for testing the SauceDemo e-commerce application. It demonstrates industry best practices including:

- **Page Object Model (POM)**: Separates test logic from page structure
- **Centralized Test Data**: Easy to maintain and update test data
- **Custom Fixtures**: Reusable test setup and teardown
- **Comprehensive Reporting**: Multiple report formats
- **CI/CD Ready**: Optimized for continuous integration pipelines

### Technology Stack
```
Playwright: ^1.57.0
Node.js: 16+
TypeScript: Latest
Test Framework: Playwright Test
Browsers: Chrome, Firefox, Safari (+ Mobile variants)
```

---

## Framework Structure

```
project-root/
│
├── src/
│   ├── config/
│   │   └── testData.ts          # Centralized test data & selectors
│   │
│   ├── pages/                   # Page Object Model
│   │   ├── BasePage.ts          # Base class with common methods
│   │   ├── LoginPage.ts         # Login page implementation
│   │   ├── InventoryPage.ts     # Products page implementation
│   │   ├── CartPage.ts          # Cart page implementation
│   │   └── CheckoutPage.ts      # Checkout page implementation
│   │
│   ├── fixtures/
│   │   └── test.ts              # Custom Playwright fixtures
│   │
│   └── utils/
│       └── helpers.ts           # Utility functions
│
├── tests/
│   ├── example.spec.ts          # Reference test file
│   ├── auth.spec.ts             # Authentication & login tests
│   ├── products.spec.ts         # Product & inventory tests
│   ├── cart.spec.ts             # Shopping cart tests
│   └── checkout.spec.ts         # Checkout & order tests
│
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI/CD
│
├── playwright-report/           # Generated HTML reports
├── test-results/                # Generated test results (JSON, XML)
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Dependencies & scripts
├── README.md                    # Quick start guide
├── FRAMEWORK_SUMMARY.md         # Framework overview
└── COMPLETE_GUIDE.md           # This file
```

### Key Directories

#### `src/config/`
**testData.ts** - Centralized configuration file
- User credentials
- Product names
- CSS selectors
- Wait times

```typescript
export const TEST_USERS = {
  standard_user: { username: '...', password: '...' },
  // ...
};

export const SELECTORS = {
  USERNAME_INPUT: '[data-test="username"]',
  // ...
};
```

#### `src/pages/`
**Page Object Model Implementation**

Each page inherits from `BasePage` and implements page-specific actions:

```typescript
export class LoginPage extends BasePage {
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }
}
```

#### `src/fixtures/`
**Custom Test Fixtures**

Fixtures provide:
- Page object instances
- Pre-authenticated user setup
- Custom assertions

```typescript
test('example', async ({ loginPage, authenticatedUser, cartPage }) => {
  // Test code uses fixtures
});
```

#### `src/utils/`
**Helper Functions**

Common utilities:
- Random data generation
- Async retry logic
- Price parsing
- Date utilities

---

## Setup Instructions

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- Basic knowledge of JavaScript/TypeScript

### Installation

1. **Clone/Download Project**
```bash
cd PlaywrightLearning
```

2. **Install Dependencies**
```bash
npm install
```

3. **Install Playwright Browsers**
```bash
npx playwright install
```

4. **Create Environment File**
```bash
cp .env.example .env
```

5. **Verify Installation**
```bash
npm test -- --list
```

This should list all available tests without errors.

---

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Interactive UI mode
npm run test:ui

# Step-by-step debugging
npm run test:debug

# View HTML report
npm run test:report
```

### Filter Tests

```bash
# Run only smoke tests
npm run test:smoke

# Run only regression tests
npm run test:regression

# Run tests matching pattern
npm test -- auth.spec.ts

# Run specific test
npm test -- --grep "should login successfully"
```

### Browser-Specific Testing

```bash
# Run on Chrome only
npm run test:chrome

# Run on Firefox only
npm run test:firefox

# Run on Safari only
npm run test:webkit

# Run on mobile browsers
npm test -- --project="Mobile Chrome"
npm test -- --project="Mobile Safari"
```

### Test Execution Options

```bash
# Run with custom timeout
npm test -- --timeout=60000

# Run with custom workers
npm test -- --workers=2

# Run with retries
npm test -- --retries=3

# Run with trace
npm test -- --trace=on

# Run in parallel
npm test -- --workers=4

# Run sequentially
npm test -- --workers=1
```

### CI/CD Execution

```bash
# Optimized for CI
CI=true npm test

# Generate all reports
npm test -- --reporter=html,junit,json
```

---

## Writing New Tests

### Test Structure

```typescript
import { expect } from '@playwright/test';
import { test } from '../src/fixtures/test';
import { PRODUCT_NAMES } from '../src/config/testData';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ authenticatedUser }) => {
    // Setup code
  });

  test('should do something', async ({ inventoryPage }) => {
    // Test code
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    
    // Assertion
    expect(await inventoryPage.getCartBadgeCount()).toContain('1');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup code
  });
});
```

### Using Custom Fixtures

#### Available Fixtures

```typescript
// Page objects (automatically instantiated)
loginPage: LoginPage
inventoryPage: InventoryPage
cartPage: CartPage
checkoutPage: CheckoutPage

// Pre-authenticated user
authenticatedUser: void  // Automatically logs in before test
```

#### Example Usage

```typescript
// Without authentication
test('login test', async ({ loginPage }) => {
  await loginPage.login('user', 'pass');
});

// With pre-authentication
test('shop test', async ({ authenticatedUser, inventoryPage }) => {
  // User already logged in
  await inventoryPage.addProductToCartByName('Product');
});
```

### Test Tagging

Mark tests for categorization:

```typescript
// Smoke test (critical path)
test('@smoke should display products', async ({ inventoryPage }) => {
  // Test code
});

// Regression test (extended coverage)
test('@regression should handle edge cases', async ({ inventoryPage }) => {
  // Test code
});

// Mobile test
test('@mobile should work on mobile', async ({ page }) => {
  // Test code
});
```

Run by tag:
```bash
npm test -- --grep @smoke
npm test -- --grep @regression
```

---

## Page Objects

### BasePage Class

Base class providing common functionality:

```typescript
class BasePage {
  // Navigation
  async goto(url: string): Promise<void>
  
  // Element interaction
  async click(selector: string): Promise<void>
  async fillText(selector: string, text: string): Promise<void>
  async getText(selector: string): Promise<string>
  
  // Assertions
  async isVisible(selector: string): Promise<boolean>
  async getElementCount(selector: string): Promise<number>
  
  // Utilities
  async waitForElement(selector: string, timeout?: number): Promise<void>
  async waitForNavigation(): Promise<void>
  async takeScreenshot(name: string): Promise<void>
}
```

### Creating New Page Objects

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/testData';

export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async doSomething(): Promise<void> {
    await this.click(SELECTORS.SOME_BUTTON);
  }

  async getResult(): Promise<string> {
    return await this.getText(SELECTORS.RESULT);
  }
}
```

### Adding Selectors

1. Update `src/config/testData.ts`:
```typescript
export const SELECTORS = {
  // ... existing selectors
  MY_ELEMENT: '[data-test="my-element"]',
};
```

2. Use in page object:
```typescript
async getMyElement(): Promise<string> {
  return await this.getText(SELECTORS.MY_ELEMENT);
}
```

---

## Best Practices

### ✅ Do's

1. **Use Page Objects**
   ```typescript
   // Good
   await loginPage.login(username, password);
   
   // Bad
   await page.fill('[data-test="username"]', username);
   ```

2. **Centralize Selectors**
   ```typescript
   // Good - in testData.ts
   export const SELECTORS = { USERNAME_INPUT: '[data-test="username"]' };
   
   // Bad - scattered in tests
   await page.fill('[data-test="username"]', user);
   ```

3. **Use Descriptive Names**
   ```typescript
   // Good
   test('should add product to cart and verify badge updates', ...)
   
   // Bad
   test('test1', ...)
   ```

4. **Wait Properly**
   ```typescript
   // Good
   await page.waitForLoadState('networkidle');
   
   // Bad
   await page.waitForTimeout(3000);
   ```

5. **Use Fixtures for Setup**
   ```typescript
   // Good
   test('shop', async ({ authenticatedUser, inventoryPage }) => {
     // Already logged in
   });
   
   // Bad
   test('shop', async ({ loginPage, inventoryPage }) => {
     await loginPage.login(...);  // Repeated setup
   });
   ```

### ❌ Don'ts

1. **Avoid Hard-coded Data**
   ```typescript
   // Bad
   await page.fill('[data-test="username"]', 'standard_user');
   
   // Good
   await loginPage.login(TEST_USERS.standard_user.username, ...);
   ```

2. **Don't Use Sleep**
   ```typescript
   // Bad
   await page.waitForTimeout(5000);
   
   // Good
   await page.waitForSelector(selector, { timeout: 5000 });
   ```

3. **Avoid Test Dependencies**
   ```typescript
   // Bad - test 2 depends on test 1
   test('test1', ...);
   test('test2', ...);  // Assumes test1 ran
   
   // Good - each test is independent
   test.beforeEach(async ({ authenticatedUser }) => {});
   ```

4. **Don't Ignore Errors**
   ```typescript
   // Bad
   try { await action(); } catch {}
   
   // Good
   await expect(element).toBeVisible();
   ```

5. **Avoid Long Tests**
   ```typescript
   // Bad - tests too many things
   test('complete workflow', async ({ page }) => {
     // 50 lines of code
   });
   
   // Good - focused tests
   test('login', async ({ loginPage }) => { });
   test('shop', async ({ inventoryPage }) => { });
   ```

---

## Troubleshooting

### Tests Timing Out

**Problem**: Tests hang or timeout

**Solutions**:
```typescript
// Increase timeout in config
timeout: 60 * 1000,  // 60 seconds

// Or for specific test
test('slow test', async ({ page }) => {
  // Test code
}, { timeout: 60000 });

// Check if page is loading
await page.waitForLoadState('networkidle');
```

### Element Not Found

**Problem**: Selector doesn't match

**Solutions**:
```typescript
// Use Playwright Inspector
npm run test:debug

// Check if element needs to scroll into view
await element.scrollIntoViewIfNeeded();

// Use locator filters
const item = page.locator('button').filter({ hasText: 'Submit' });
await item.click();

// Wait for element
await page.waitForSelector(selector, { timeout: 5000 });
```

### Flaky Tests

**Problem**: Tests pass/fail inconsistently

**Solutions**:
```typescript
// Use explicit waits
await page.waitForLoadState('networkidle');

// Check element is stable
await expect(element).toBeStable();

// Retry on failure
test.describe('suite', () => {
  test.use({ screenshot: 'only-on-failure' });
});

// Increase timeout
test('flaky test', async ({ page }) => {
  // Test code
}, { timeout: 60000 });
```

### Browser Crashes

**Problem**: Browser process exits unexpectedly

**Solutions**:
```bash
# Clear browser cache
rm -rf ~/.cache/chromium

# Update Playwright
npm install -D @playwright/test@latest

# Run with new browser context
npm test -- --no-reuse-context
```

### Reports Not Generated

**Problem**: Test reports missing

**Solutions**:
```bash
# Check report configuration
cat playwright.config.ts

# Generate report manually
npx playwright show-report

# Check test results directory
ls test-results/

# Run with explicit reporter
npm test -- --reporter=html
```

### VS Code Integration Issues

**Problem**: IntelliSense not working

**Solutions**:
1. Install Playwright test extension
2. Reload VS Code
3. Clear TypeScript cache:
   ```bash
   rm -rf node_modules/.cache
   npm install
   ```

---

## Performance Tips

### Optimize Test Speed

```typescript
// Run tests in parallel (default)
fullyParallel: true

// Reduce unnecessary waits
trace: 'on-first-retry'  // Only on retry

// Use focused mode for development
test.only('important test', ...)

// Skip slow tests in CI
test('slow @slow', async ({ page }) => {
  // Only run locally
}, { tag: '@slow' });
```

### Monitor Test Health

```bash
# See slowest tests
npm test -- --reporter=verbose

# Generate detailed report
npm test -- --reporter=html

# Check for flaky tests
npm test -- --retries=3
```

---

## Maintenance Checklist

### Weekly
- [ ] Review failed tests
- [ ] Update test data if needed
- [ ] Check selector validity

### Monthly
- [ ] Update Playwright version
- [ ] Review test coverage
- [ ] Optimize slow tests

### Quarterly
- [ ] Update dependencies
- [ ] Refactor duplicate code
- [ ] Add new test scenarios

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test Guide](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [SauceDemo Application](https://www.saucedemo.com/)
- [Best Practices Guide](https://playwright.dev/docs/best-practices)

---

## Quick Reference

### Common Commands
```bash
npm test                    # Run all tests
npm run test:headed         # With browser visible
npm run test:debug          # Interactive debugging
npm run test:ui             # UI mode
npm run test:smoke          # Smoke tests only
npm run test:report         # View HTML report
```

### Common Fixtures
```typescript
{ page }                    # Playwright page object
{ browser }                 # Browser instance
{ context }                 # Browser context
{ loginPage }               # LoginPage instance
{ inventoryPage }           # InventoryPage instance
{ cartPage }                # CartPage instance
{ checkoutPage }            # CheckoutPage instance
{ authenticatedUser }       # Pre-logged-in user
```

### Common Assertions
```typescript
expect(value).toBe(expected)
expect(value).toContain(substring)
expect(element).toBeVisible()
expect(element).toBeEnabled()
expect(page).toHaveURL(url)
expect(page).toHaveTitle(title)
expect(list).toHaveLength(number)
```

---

## Support

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review test examples in `tests/` directory
3. Consult Playwright documentation
4. Check framework summary in FRAMEWORK_SUMMARY.md

---

**Version**: 1.0.0  
**Last Updated**: December 2025  
**Maintainer**: QA Team
