# Playwright Automation Framework - Simple Beginner's Guide

## What Did We Build?

Imagine a robot that automatically tests a shopping website. Instead of a human clicking buttons and checking if things work, this robot does it automatically. That's what we built!

---

## Step-by-Step Explanation

### **STEP 1: What is Playwright?**
- Playwright is a tool that controls a web browser automatically
- Think of it like a remote control for the browser
- It can click buttons, type text, and check if things appear on screen
- It tests the website: https://www.saucedemo.com/

---

### **STEP 2: How We Organized the Code**

We organized everything into folders, like organizing a house:

```
🏠 Project Folder
├── 📁 src/              (The "brain" of the robot)
│   ├── 📁 pages/        (How to interact with each page)
│   ├── 📁 config/       (Test data and information)
│   ├── 📁 fixtures/     (Setup helpers)
│   └── 📁 utils/        (Useful tools)
├── 📁 tests/            (The actual tests - what the robot does)
├── 📁 playwright-report/ (Reports showing what happened)
└── 📁 test-results/     (Detailed results)
```

---

### **STEP 3: The Page Objects (Pages Folder)**

**What are they?** Instructions for how to interact with different pages of the website.

Think of it like instruction cards:

#### **LoginPage.ts** - Login Card
```
What it does:
✓ Go to login page
✓ Type username
✓ Type password
✓ Click Login button
✓ Check if login worked or failed
```

#### **InventoryPage.ts** - Shopping Page Card
```
What it does:
✓ Show list of products
✓ Add items to cart
✓ Remove items from cart
✓ Check cart count
✓ Click on products
```

#### **CartPage.ts** - Shopping Cart Card
```
What it does:
✓ View items in cart
✓ Remove items
✓ Proceed to checkout
✓ Check total price
```

#### **CheckoutPage.ts** - Checkout Card
```
What it does:
✓ Enter shipping address
✓ Check for errors
✓ Complete the purchase
✓ See success message
```

---

### **STEP 4: Test Data (config Folder)**

**What is it?** All the information the robot needs (like a recipe's ingredient list)

```
Usernames & Passwords:
- standard_user / secret_sauce
- locked_out_user / secret_sauce
- problem_user / secret_sauce

Product Names:
- Sauce Labs Backpack
- Sauce Labs Bike Light
- Sauce Labs Bolt T-Shirt

Website Element Locations:
- Login button position
- Product names position
- Cart link position
- Etc.
```

---

### **STEP 5: The Tests (tests Folder)**

**What are they?** The actual scenarios the robot tests. Like a checklist!

#### **auth.spec.ts** - LOGIN TESTS ✓
```
Test 1: Can I see login page?
Test 2: Can I login with correct password?
Test 3: Does it reject locked users?
Test 4: Does it reject wrong password?
Test 5: Does it show error with empty username?
Test 6: Does it show error with empty password?
Test 7: Can other users login?
```

#### **products.spec.ts** - SHOPPING TESTS ✓
```
Test 1: Are all products showing?
Test 2: Do products have names and prices?
Test 3: Can I add one product to cart?
Test 4: Can I add multiple products to cart?
Test 5: Can I remove products?
Test 6: Does cart count update correctly?
Test 7: Can I view product details?
```

#### **cart.spec.ts** - CART TESTS ✓
```
Test 1: Can I view items in cart?
Test 2: Are the right items showing in cart?
Test 3: Can I remove items from cart?
Test 4: Can I continue shopping?
Test 5: Can I go to checkout?
Test 6: Does empty cart work?
Test 7: Does price calculation work?
```

#### **checkout.spec.ts** - PURCHASE TESTS ✓
```
Test 1: Can I enter shipping info?
Test 2: Does it require first name?
Test 3: Does it require last name?
Test 4: Does it require postal code?
Test 5: Can I complete the purchase?
Test 6: Can I cancel checkout?
Test 7: Can I logout after purchase?
```

**Total: 33 Different Tests!**

---

## How Does It Work? (The Flow)

### **Simple Example: "Add Item to Cart and Checkout"**

```
Step 1: Robot goes to website
Step 2: Robot types username "standard_user"
Step 3: Robot types password "secret_sauce"
Step 4: Robot clicks Login button
Step 5: Robot waits for products page to load
Step 6: Robot finds "Sauce Labs Backpack" product
Step 7: Robot clicks "Add to Cart" button
Step 8: Robot checks that cart shows "1" item
Step 9: Robot clicks cart icon
Step 10: Robot clicks "Checkout" button
Step 11: Robot types "John" for first name
Step 12: Robot types "Doe" for last name
Step 13: Robot types "12345" for postal code
Step 14: Robot clicks "Continue" button
Step 15: Robot clicks "Finish" button
Step 16: Robot checks for success message ✓
```

---

## Running the Tests (How to Use It)

### **Command 1: Run All Tests**
```bash
npm test
```
**What it does:** The robot goes through ALL 33 tests and reports results

---

### **Command 2: Run Only Important Tests (Smoke Tests)**
```bash
npm run test:smoke
```
**What it does:** Runs only the critical tests - quick check if system works

---

### **Command 3: Run with Visible Browser**
```bash
npm run test:headed
```
**What it does:** You see the robot clicking and typing in real-time!

---

### **Command 4: Debug Mode**
```bash
npm run test:debug
```
**What it does:** Step by step - you can pause and see exactly what's happening

---

### **Command 5: See Results Report**
```bash
npm run test:report
```
**What it does:** Opens a detailed HTML report showing all test results

---

## What Tests Check? (Simple Examples)

### **Test: Login with Wrong Password**
```
Expected: Error message appears
Result: ✓ PASSED (Error appeared as expected)
```

### **Test: Add Item to Cart**
```
Expected: Cart shows "1"
Result: ✓ PASSED (Cart count is correct)
```

### **Test: Empty Cart**
```
Expected: No items in cart
Result: ✓ PASSED (Cart is empty)
```

### **Test: Complete Purchase**
```
Expected: Success message appears
Result: ✓ PASSED (Purchase worked!)
```

---

## The Configuration File

**playwright.config.ts** - The Settings
```
Base Website: https://www.saucedemo.com/
Timeout: 30 seconds (wait this long before giving up)
Browsers to Test: Chrome, Firefox, Safari, Mobile
Screenshot on Failure: Yes (take picture if test fails)
Video on Failure: Yes (record video if test fails)
Reports: HTML, XML, JSON
```

---

## Reports - What Do They Show?

### **HTML Report (Pretty & Visual)**
- Shows which tests passed ✓
- Shows which tests failed ✗
- Screenshots of failures
- Videos of failures
- Time taken for each test

### **JUnit Report (For Computers)**
- For sending to other systems
- Shows summary
- Shows each test result

### **JSON Report (Data Format)**
- All results in data format
- Can process with other tools

---

## Test Tags Explained

We tagged tests into groups:

### **@smoke Tests** (Most Important - 14 tests)
- Quick health check
- Tests the most important features
- Should run every time
- Run with: `npm run test:smoke`

### **@regression Tests** (Thorough Check - 19 tests)
- Tests everything in detail
- Takes longer
- Run after big changes
- Run with: `npm run test:regression`

---

## Browser Support - Multiple Browsers

The robot tests on different browsers:
```
✓ Chrome (most popular)
✓ Firefox (alternative)
✓ Safari (Apple browser)
✓ Mobile Chrome (phones)
✓ Mobile Safari (iPhones)
```

All tests run on all browsers = more thorough testing!

---

## What Problems Does It Catch?

The robot checks for:
```
✓ Can you login?
✓ Are products showing?
✓ Can you add to cart?
✓ Does price calculate correctly?
✓ Can you checkout?
✓ Does it show errors when needed?
✓ Can you logout?
✓ Does empty cart work?
✓ Can you remove items?
✓ Does it work on mobile?
```

---

## Real-World Example: Day-to-Day Usage

### **Monday Morning - Quick Check**
```bash
npm run test:smoke
# Takes 5-10 minutes
# Reports: All green? Good to go! All red? Something broke!
```

### **Before Releasing New Feature**
```bash
npm test
# Takes 30-45 minutes
# Tests EVERYTHING
# Reports: Ready to release or need to fix?
```

### **Debugging a Failure**
```bash
npm run test:debug
# See exactly what the robot is doing
# Find where it failed
# Check what went wrong
```

---

## File Purposes - Quick Reference

| File | Purpose |
|------|---------|
| **BasePage.ts** | Common actions (click, type, wait) |
| **LoginPage.ts** | How to login to the website |
| **InventoryPage.ts** | How to browse products |
| **CartPage.ts** | How to manage shopping cart |
| **CheckoutPage.ts** | How to complete purchase |
| **testData.ts** | All test information (passwords, product names) |
| **helpers.ts** | Useful tools (random data, wait functions) |
| **test.ts** | Setup before each test (login, etc.) |
| **auth.spec.ts** | LOGIN tests (7 tests) |
| **products.spec.ts** | PRODUCT tests (9 tests) |
| **cart.spec.ts** | CART tests (8 tests) |
| **checkout.spec.ts** | PURCHASE tests (9 tests) |

---

## Summary - What We Built

✅ **Automated Robot** - Tests website automatically
✅ **Organization** - Code organized in folders
✅ **33 Tests** - Tests all major features
✅ **Multiple Browsers** - Tests on Chrome, Firefox, Safari, Mobile
✅ **Error Handling** - Catches problems and shows where
✅ **Reports** - Pretty HTML reports showing results
✅ **Easy to Run** - Simple commands like `npm test`
✅ **Easy to Maintain** - All test data in one place
✅ **Reusable Code** - Don't repeat yourself

---

## Next Steps for Learning

1. **Run the tests** - See them in action
2. **Check the reports** - See what passed/failed
3. **Modify a test** - Try changing something small
4. **Add a new test** - Create a simple test
5. **Debug a failure** - Use debug mode to see what's wrong

---

## Think of It Like...

**Traditional Testing (Manual):**
- Person 1: Clicks login button
- Person 2: Types password
- Person 3: Checks if it worked
- Person 4: Tests checkout
- Takes hours, prone to mistakes

**Automated Testing (Our Robot):**
- Robot does ALL of it automatically
- Takes minutes
- No mistakes
- Can run 24/7
- Can run on many browsers at once

This saves time, money, and catches bugs before users see them!
