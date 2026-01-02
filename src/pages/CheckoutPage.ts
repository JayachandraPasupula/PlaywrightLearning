import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/testData';

/**
 * Checkout Page Object
 */
export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Enter first name
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.fillText(SELECTORS.FIRST_NAME_INPUT, firstName);
  }

  /**
   * Enter last name
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.fillText(SELECTORS.LAST_NAME_INPUT, lastName);
  }

  /**
   * Enter postal code
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fillText(SELECTORS.POSTAL_CODE_INPUT, postalCode);
  }

  /**
   * Fill checkout information
   */
  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinueButton(): Promise<void> {
    await this.click(SELECTORS.CONTINUE_BUTTON);
  }

  /**
   * Click finish button
   */
  async clickFinishButton(): Promise<void> {
    await this.click(SELECTORS.FINISH_BUTTON);
  }

  /**
   * Click cancel button
   */
  async clickCancelButton(): Promise<void> {
    await this.click(SELECTORS.CANCEL_BUTTON);
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    const errorElement = await this.page.locator('[data-test="error"]');
    return await errorElement.textContent() || '';
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isVisible('[data-test="error"]');
  }

  /**
   * Complete order with information
   */
  async completeOrder(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillCheckoutInfo(firstName, lastName, postalCode);
    await this.clickContinueButton();
    await this.clickFinishButton();
  }

  /**
   * Check if checkout is complete
   */
  async isCheckoutComplete(): Promise<boolean> {
    return await this.isVisible('[data-test="complete-header"]');
  }

  /**
   * Get completion message
   */
  async getCompletionMessage(): Promise<string> {
    return await this.getText('[data-test="complete-text"]');
  }
}
