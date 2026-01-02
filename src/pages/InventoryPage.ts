import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/testData';

/**
 * Inventory/Products Page Object
 */
export class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Get all products on the page
   */
  async getProductNames(): Promise<string[]> {
    const products = await this.page.locator(SELECTORS.PRODUCT_NAME).allTextContents();
    return products;
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return await this.getElementCount(SELECTORS.INVENTORY_ITEM);
  }

  /**
   * Add product to cart by name
   */
  async addProductToCartByName(productName: string): Promise<void> {
    const productItem = this.page.locator(SELECTORS.INVENTORY_ITEM).filter({
      has: this.page.locator(SELECTORS.PRODUCT_NAME, { hasText: productName }),
    });

    const addButton = productItem.locator(SELECTORS.ADD_TO_CART_BUTTON);
    await addButton.click();
  }

  /**
   * Remove product from cart by name
   */
  async removeProductByName(productName: string): Promise<void> {
    const productItem = this.page.locator(SELECTORS.INVENTORY_ITEM).filter({
      has: this.page.locator(SELECTORS.PRODUCT_NAME, { hasText: productName }),
    });

    const removeButton = productItem.locator(SELECTORS.REMOVE_BUTTON);
    await removeButton.click();
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount(): Promise<string> {
    if (await this.isVisible(SELECTORS.CART_BADGE)) {
      return await this.getText(SELECTORS.CART_BADGE);
    }
    return '0';
  }

  /**
   * Click on cart link
   */
  async clickCartLink(): Promise<void> {
    await this.click(SELECTORS.CART_LINK);
  }

  /**
   * Get product price by name
   */
  async getProductPriceByName(productName: string): Promise<string> {
    const productItem = this.page.locator(SELECTORS.INVENTORY_ITEM).filter({
      has: this.page.locator(SELECTORS.PRODUCT_NAME, { hasText: productName }),
    });

    return await productItem.locator(SELECTORS.PRODUCT_PRICE).textContent() || '';
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption: string): Promise<void> {
    await this.click(SELECTORS.SORT_DROPDOWN);
    await this.page.locator(`[data-test-id="${sortOption}"]`).click();
  }

  /**
   * Click on product by name to view details
   */
  async clickProductByName(productName: string): Promise<void> {
    const productItem = this.page.locator(SELECTORS.INVENTORY_ITEM).filter({
      has: this.page.locator(SELECTORS.PRODUCT_NAME, { hasText: productName }),
    });

    await productItem.locator(SELECTORS.PRODUCT_NAME).click();
  }

  /**
   * Check if inventory page is loaded
   */
  async isInventoryPageLoaded(): Promise<boolean> {
    return await this.isVisible(SELECTORS.INVENTORY_CONTAINER);
  }

  /**
   * Open menu
   */
  async openMenu(): Promise<void> {
    await this.click(SELECTORS.MENU_BUTTON);
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await this.openMenu();
    await this.click(SELECTORS.LOGOUT_LINK);
  }
}
