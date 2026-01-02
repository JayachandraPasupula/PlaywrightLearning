import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/testData';

/**
 * Cart Page Object
 */
export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    const itemCount = await this.getElementCount(SELECTORS.CART_ITEM);
    return itemCount === 0;
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    return await this.getElementCount(SELECTORS.CART_ITEM);
  }

  /**
   * Get cart item names
   */
  async getCartItemNames(): Promise<string[]> {
    return await this.page.locator('[data-test="cart-item-label"]').allTextContents();
  }

  /**
   * Click checkout button
   */
  async clickCheckoutButton(): Promise<void> {
    await this.click(SELECTORS.CHECKOUT_BUTTON);
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShoppingButton(): Promise<void> {
    await this.click(SELECTORS.CONTINUE_SHOPPING);
  }

  /**
   * Remove item from cart by name
   */
  async removeItemFromCart(itemName: string): Promise<void> {
    const cartItem = this.page.locator('[data-test="cart-item"]').filter({
      has: this.page.locator('[data-test="cart-item-label"]', { hasText: itemName }),
    });

    const removeButton = cartItem.locator(SELECTORS.REMOVE_BUTTON);
    await removeButton.click();
  }

  /**
   * Verify item exists in cart
   */
  async isItemInCart(itemName: string): Promise<boolean> {
    const items = await this.getCartItemNames();
    return items.some(item => item.includes(itemName));
  }

  /**
   * Get total price
   */
  async getTotalPrice(): Promise<string> {
    const totalElement = await this.page.locator('[data-test="subtotal-label"]').textContent();
    return totalElement || '0';
  }
}
