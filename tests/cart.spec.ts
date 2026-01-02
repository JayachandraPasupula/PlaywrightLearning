import { expect } from '@playwright/test';
import { test } from '../src/fixtures/test';
import { PRODUCT_NAMES } from '../src/config/testData';

/**
 * Shopping Cart Tests - @smoke
 */
test.describe('@smoke Shopping Cart Tests', () => {
  test('should view items in cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BIKE_LIGHT);
    
    await inventoryPage.clickCartLink();
    
    expect(await cartPage.getCartItemsCount()).toBe(2);
  });

  test('should verify added items in cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    
    expect(await cartPage.isItemInCart(PRODUCT_NAMES.BACKPACK)).toBeTruthy();
  });

  test('should remove item from cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BIKE_LIGHT);
    await inventoryPage.clickCartLink();
    
    const initialCount = await cartPage.getCartItemsCount();
    await cartPage.removeItemFromCart(PRODUCT_NAMES.BACKPACK);
    const finalCount = await cartPage.getCartItemsCount();
    
    expect(finalCount).toBe(initialCount - 1);
  });

  test('should continue shopping from cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    await cartPage.clickContinueShoppingButton();
    
    expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
  });

  test('should proceed to checkout from cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    await cartPage.clickCheckoutButton();
    
    const currentUrl = await cartPage.getCurrentUrl();
    expect(currentUrl).toContain('checkout-step-one');
  });
});

/**
 * Cart Tests - @regression
 */
test.describe('@regression Cart Extended Tests', () => {
  test('should handle empty cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.clickCartLink();
    
    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });

  test('should maintain cart items when navigating', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    const initialCount = await inventoryPage.getCartBadgeCount();
    
    await inventoryPage.clickCartLink();
    await cartPage.clickContinueShoppingButton();
    
    const finalCount = await inventoryPage.getCartBadgeCount();
    expect(initialCount).toEqual(finalCount);
  });

  test('should remove multiple items from cart', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BIKE_LIGHT);
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BOLT_SHIRT);
    
    await inventoryPage.clickCartLink();
    
    await cartPage.removeItemFromCart(PRODUCT_NAMES.BACKPACK);
    await cartPage.removeItemFromCart(PRODUCT_NAMES.BIKE_LIGHT);
    
    expect(await cartPage.getCartItemsCount()).toBe(1);
  });

  test('should calculate total price correctly', async ({ authenticatedUser, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCartByName(PRODUCT_NAMES.BACKPACK);
    await inventoryPage.clickCartLink();
    
    const totalPrice = await cartPage.getTotalPrice();
    expect(totalPrice).toMatch(/\$\d+\.\d{2}/);
  });
});
