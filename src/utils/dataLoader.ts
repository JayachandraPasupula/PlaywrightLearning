import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Load test data from JSON file
 */
export function loadTestDataFromJson(): any {
  const jsonPath = path.join(__dirname, 'testData.json');
  const fileContent = fs.readFileSync(jsonPath, 'utf-8');
  return JSON.parse(fileContent);
}

/**
 * Load test data from CSV file
 * CSV format: type,name,value,description
 */
export function loadTestDataFromCsv(): any {
  const csvPath = path.join(__dirname, 'testData.csv');
  const fileContent = fs.readFileSync(csvPath, 'utf-8');
  const lines = fileContent.split('\n').filter(line => line.trim() && !line.startsWith('type'));

  const data = {
    users: {},
    products: {},
    selectors: {},
    timeouts: {},
  };

  lines.forEach((line) => {
    const [type, name, value, description] = line.split(',').map(v => v.trim());

    switch (type) {
      case 'user':
        const [username, password] = value.split(':');
        data.users[name] = { username, password };
        break;

      case 'product':
        data.products[name] = value;
        break;

      case 'selector':
        data.selectors[name] = value;
        break;

      case 'timeout':
        data.timeouts[name] = parseInt(value);
        break;
    }
  });

  return data;
}

/**
 * Merge test data from JSON and CSV
 */
export function mergeTestData(json: any, csv: any): any {
  return {
    testUsers: json.testUsers || csv.users,
    productNames: json.productNames || csv.products,
    selectors: json.selectors || csv.selectors,
    waitTimes: json.waitTimes || csv.timeouts,
  };
}

/**
 * Export test data in multiple formats
 */
export function exportTestDataAsJson(data: any): string {
  return JSON.stringify(data, null, 2);
}

export function exportTestDataAsCsv(data: any): string {
  const lines = ['type,name,value,description'];

  // Export users
  Object.entries(data.testUsers || {}).forEach(([name, user]: any) => {
    lines.push(`user,${name},"${user.username}:${user.password}",User account`);
  });

  // Export products
  Object.entries(data.productNames || {}).forEach(([name, product]: any) => {
    lines.push(`product,${name},"${product}",Product name`);
  });

  // Export selectors
  Object.entries(data.selectors || {}).forEach(([name, selector]: any) => {
    lines.push(`selector,${name},"${selector}",CSS selector`);
  });

  // Export timeouts
  Object.entries(data.waitTimes || {}).forEach(([name, timeout]: any) => {
    lines.push(`timeout,${name},${timeout},Wait timeout in milliseconds`);
  });

  return lines.join('\n');
}
