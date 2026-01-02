/**
 * Test data and constants for SauceDemo automation
 * Data is loaded from testData.json
 */

import testDataJson from './testData.json';

// Load test users from JSON
export const TEST_USERS = testDataJson.testUsers;

// Load product names from JSON
export const PRODUCT_NAMES = testDataJson.productNames;

// Load all selectors from JSON and flatten for backward compatibility
export const SELECTORS = {
  // Login page selectors
  USERNAME_INPUT: testDataJson.selectors.login.USERNAME_INPUT,
  PASSWORD_INPUT: testDataJson.selectors.login.PASSWORD_INPUT,
  LOGIN_BUTTON: testDataJson.selectors.login.LOGIN_BUTTON,
  ERROR_MESSAGE: testDataJson.selectors.login.ERROR_MESSAGE,

  // Inventory page selectors
  INVENTORY_CONTAINER: testDataJson.selectors.inventory.INVENTORY_CONTAINER,
  INVENTORY_ITEM: testDataJson.selectors.inventory.INVENTORY_ITEM,
  PRODUCT_NAME: testDataJson.selectors.inventory.PRODUCT_NAME,
  PRODUCT_PRICE: testDataJson.selectors.inventory.PRODUCT_PRICE,
  ADD_TO_CART_BUTTON: testDataJson.selectors.inventory.ADD_TO_CART_BUTTON,
  REMOVE_BUTTON: testDataJson.selectors.inventory.REMOVE_BUTTON,
  SORT_DROPDOWN: testDataJson.selectors.inventory.SORT_DROPDOWN,

  // Cart page selectors
  CART_BADGE: testDataJson.selectors.cart.CART_BADGE,
  CART_LINK: testDataJson.selectors.cart.CART_LINK,
  CART_ITEM: testDataJson.selectors.cart.CART_ITEM,
  CHECKOUT_BUTTON: testDataJson.selectors.cart.CHECKOUT_BUTTON,
  CONTINUE_SHOPPING: testDataJson.selectors.cart.CONTINUE_SHOPPING,

  // Checkout page selectors
  FIRST_NAME_INPUT: testDataJson.selectors.checkout.FIRST_NAME_INPUT,
  LAST_NAME_INPUT: testDataJson.selectors.checkout.LAST_NAME_INPUT,
  POSTAL_CODE_INPUT: testDataJson.selectors.checkout.POSTAL_CODE_INPUT,
  CONTINUE_BUTTON: testDataJson.selectors.checkout.CONTINUE_BUTTON,
  FINISH_BUTTON: testDataJson.selectors.checkout.FINISH_BUTTON,
  CANCEL_BUTTON: testDataJson.selectors.checkout.CANCEL_BUTTON,

  // Menu selectors
  MENU_BUTTON: testDataJson.selectors.menu.MENU_BUTTON,
  LOGOUT_LINK: testDataJson.selectors.menu.LOGOUT_LINK,
};

// Load wait times from JSON
export const WAIT_TIMES = testDataJson.waitTimes;
