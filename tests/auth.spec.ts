import { expect } from '@playwright/test';
import { test } from '../src/fixtures/test';
import { TEST_USERS } from '../src/config/testData';

/**
 * Login Tests - @smoke
 */
test.describe('@smoke Login Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLogin();
  });

  test('should display login page elements', async ({ loginPage }) => {
    expect(await loginPage.isUsernameInputVisible()).toBeTruthy();
    expect(await loginPage.getLoginButtonText()).toContain('LOGIN');
  });

  test('should login successfully with standard user', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(
      TEST_USERS.standard_user.username,
      TEST_USERS.standard_user.password
    );

    expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
    expect(await inventoryPage.getProductCount()).toBeGreaterThan(0);
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(
      TEST_USERS.locked_out_user.username,
      TEST_USERS.locked_out_user.password
    );

    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('locked out');
  });

  test('should show error for invalid password', async ({ loginPage }) => {
    await loginPage.login(TEST_USERS.standard_user.username, 'invalid_password');

    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('should show error for empty username', async ({ loginPage }) => {
    await loginPage.enterPassword(TEST_USERS.standard_user.password);
    await loginPage.clickLoginButton();

    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('should show error for empty password', async ({ loginPage }) => {
    await loginPage.enterUsername(TEST_USERS.standard_user.username);
    await loginPage.clickLoginButton();

    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
  });
});

/**
 * Login Tests - @regression
 */
test.describe('@regression Login Extended Tests', () => {
  test('should login with problem user', async ({ loginPage, inventoryPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(
      TEST_USERS.problem_user.username,
      TEST_USERS.problem_user.password
    );

    expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
  });

  test('should login with performance glitch user', async ({ loginPage, inventoryPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.login(
      TEST_USERS.performance_glitch_user.username,
      TEST_USERS.performance_glitch_user.password
    );

    expect(await inventoryPage.isInventoryPageLoaded()).toBeTruthy();
  });
});
