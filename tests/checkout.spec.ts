import { expect } from '@playwright/test';
import { test } from '../src/fixtures/test';
import { PRODUCT_NAMES } from '../src/config/testData';

/**
 * Checkout and Order Tests - @smoke
 */
test.describe('@smoke Checkout and Order Tests', () => {
  test.beforeEach(async ({ authenticatedUser, inventoryPage, cartPage }) => {
    // Add product and navigate to cart
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    await cartPage.clickCheckoutButton();
  });

  test('should fill checkout information correctly', async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinueButton();
    
    const currentUrl = await checkoutPage.getCurrentUrl();
    expect(currentUrl).toContain('checkout-step-two');
  });

  test('should show error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.enterLastName('Doe');
    await checkoutPage.enterPostalCode('12345');
    await checkoutPage.clickContinueButton();
    
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('should show error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.enterFirstName('John');
    await checkoutPage.enterPostalCode('12345');
    await checkoutPage.clickContinueButton();
    
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('should show error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.enterFirstName('John');
    await checkoutPage.enterLastName('Doe');
    await checkoutPage.clickContinueButton();
    
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('should complete full checkout process', async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinueButton();
    await checkoutPage.clickFinishButton();
    
    expect(await checkoutPage.isCheckoutComplete()).toBeTruthy();
    const message = await checkoutPage.getCompletionMessage();
    expect(message).toContain('Your order has been dispatched');
  });

  test('should cancel checkout', async ({ checkoutPage, inventoryPage }) => {
    await checkoutPage.clickCancelButton();
    
    expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
  });
});

/**
 * Complete Purchase Workflow - @regression
 */
test.describe('@regression Complete Purchase Workflow', () => {
  test('should complete purchase with multiple items', async ({ authenticatedUser, inventoryPage, cartPage, checkoutPage }) => {
    // Add multiple items
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BIKE_LIGHT);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BOLT_SHIRT);
    
    // View cart
    await inventoryPage.clickCartLink();
    expect(await cartPage.getCartItemsCount()).toBe(3);
    
    // Checkout
    await cartPage.clickCheckoutButton();
    await checkoutPage.completeOrder('Jane', 'Smith', '54321');
    
    // Verify completion
    expect(await checkoutPage.isCheckoutComplete()).toBeTruthy();
  });

  test('should proceed through all checkout steps', async ({ authenticatedUser, inventoryPage, cartPage, checkoutPage }) => {
    // Step 1: Add to cart and go to cart
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    
    // Step 2: Start checkout
    const initialUrl = await cartPage.getCurrentUrl();
    await cartPage.clickCheckoutButton();
    
    const checkoutOneUrl = await checkoutPage.getCurrentUrl();
    expect(checkoutOneUrl).not.toEqual(initialUrl);
    expect(checkoutOneUrl).toContain('checkout-step-one');
    
    // Step 3: Fill info and continue
    await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinueButton();
    
    const checkoutTwoUrl = await checkoutPage.getCurrentUrl();
    expect(checkoutTwoUrl).toContain('checkout-step-two');
    
    // Step 4: Complete order
    await checkoutPage.clickFinishButton();
    
    const finishUrl = await checkoutPage.getCurrentUrl();
    expect(finishUrl).toContain('checkout-complete');
    expect(await checkoutPage.isCheckoutComplete()).toBeTruthy();
  });

  test('should maintain user session after logout', async ({ authenticatedUser, inventoryPage, loginPage }) => {
    // Logout
    await inventoryPage.logout();
    
    // Should be back at login page
    expect(await loginPage.isUsernameInputVisible()).toBeTruthy();
  });
});
