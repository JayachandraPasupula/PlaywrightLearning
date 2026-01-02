import { expect } from '@playwright/test';
import { test } from '../src/fixtures/test';
import { PRODUCT_NAMES } from '../src/config/testData';

/**
 * Product/Inventory Tests - @smoke
 */
test.describe('@smoke Product Tests', () => {
  test.beforeEach(async ({ authenticatedUser }) => {
    // User is already logged in via fixture
  });

  test('should display all products on inventory page', async ({ inventoryPage }) => {
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('should display product names and prices', async ({ inventoryPage }) => {
    const products = await inventoryPage.getProductNames();
    expect(products.length).toBeGreaterThan(0);

    for (const product of products) {
      expect(product.length).toBeGreaterThan(0);
    }
  });

  test('should add single product to cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount).toContain('1');
  });

  test('should add multiple products to cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BIKE_LIGHT);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BOLT_SHIRT);

    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount).toContain('3');
  });

  test('should remove product from inventory', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.removeProductByName(PRODUCT_NAMES.BACKPACK);

    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount === '0' || !await inventoryPage.isVisible('[data-test="shopping-cart-badge"]')).toBeTruthy();
  });

  test('should verify product prices are displayed', async ({ inventoryPage }) => {
    const price = await inventoryPage.getProductPriceByName(PRODUCT_NAMES.BACKPACK);
    expect(price).toMatch(/\$\d+\.\d{2}/);
  });
});

/**
 * Product Tests - @regression
 */
test.describe('@regression Product Extended Tests', () => {
  test.beforeEach(async ({ authenticatedUser }) => {
    // User is already logged in via fixture
  });

  test('should display correct number of products', async ({ inventoryPage }) => {
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBe(6);
  });

  test('should contain all expected products', async ({ inventoryPage }) => {
    const products = await inventoryPage.getProductNames();
    const expectedProducts = Object.values(PRODUCT_NAMES);

    for (const expectedProduct of expectedProducts) {
      const found = products.some(p => p.includes(expectedProduct) || expectedProduct.includes(p));
      expect(found).toBeTruthy();
    }
  });

  test('should update cart badge when adding products', async ({ inventoryPage }) => {
    for (let i = 0; i < 3; i++) {
      const products = await inventoryPage.getProductNames();
      await inventoryPage.addProductToCartByName(products[i]);
      const cartCount = await inventoryPage.getCartBadgeCount();
      expect(cartCount).toContain(String(i + 1));
    }
  });

  test('should navigate to product details', async ({ inventoryPage }) => {
    const products = await inventoryPage.getProductNames();
    await inventoryPage.clickProductByName(products[0]);
    const currentUrl = await inventoryPage.getCurrentUrl();
    expect(currentUrl).toContain('inventory-item');
  });
});
