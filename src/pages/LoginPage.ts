import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/testData';

/**
 * Login Page Object
 */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin(): Promise<void> {
    await this.goto('');
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fillText(SELECTORS.USERNAME_INPUT, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fillText(SELECTORS.PASSWORD_INPUT, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(SELECTORS.LOGIN_BUTTON);
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    await this.waitForNavigation();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(SELECTORS.ERROR_MESSAGE);
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isVisible(SELECTORS.ERROR_MESSAGE);
  }

  /**
   * Check if username input is visible
   */
  async isUsernameInputVisible(): Promise<boolean> {
    return await this.isVisible(SELECTORS.USERNAME_INPUT);
  }

  /**
   * Get login button text
   */
  async getLoginButtonText(): Promise<string> {
    return await this.getText(SELECTORS.LOGIN_BUTTON);
  }
}
