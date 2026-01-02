/**
 * Utility functions for test helpers
 */

/**
 * Generate random email
 */
export const generateRandomEmail = (): string => {
  return `user_${Date.now()}@example.com`;
};

/**
 * Generate random string
 */
export const generateRandomString = (length: number = 10): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Wait for specified time in milliseconds
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Retry function with exponential backoff
 */
export const retryAsync = async (
  fn: () => Promise<any>,
  retries: number = 3,
  delay: number = 1000
): Promise<any> => {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryAsync(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

/**
 * Format price string to number
 */
export const parsePriceToNumber = (priceString: string): number => {
  const cleanPrice = priceString.replace(/[^0-9.]/g, '');
  return parseFloat(cleanPrice);
};

/**
 * Compare two price strings
 */
export const comparePrices = (price1: string, price2: string): boolean => {
  return parsePriceToNumber(price1) === parsePriceToNumber(price2);
};

/**
 * Get current date in format YYYY-MM-DD
 */
export const getCurrentDate = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

/**
 * Get timestamp for file naming
 */
export const getTimestamp = (): string => {
  return new Date().getTime().toString();
};
