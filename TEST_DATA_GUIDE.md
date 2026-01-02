# Test Data Management - JSON & CSV Format

## Overview

Test data is now stored in **JSON and CSV formats** for easy maintenance without modifying code.

---

## 📂 File Locations

```
src/config/
├── testData.ts          ← TypeScript exports (loads from JSON)
├── testData.json        ← JSON format (primary)
└── testData.csv         ← CSV format (alternative)

src/utils/
└── dataLoader.ts        ← Utility to load/export data
```

---

## 📋 JSON Format (`testData.json`)

### Structure

```json
{
  "testUsers": {
    "standard_user": {
      "username": "standard_user",
      "password": "secret_sauce"
    }
  },
  "productNames": {
    "BACKPACK": "Sauce Labs Backpack"
  },
  "selectors": {
    "login": { ... },
    "inventory": { ... },
    "cart": { ... },
    "checkout": { ... },
    "menu": { ... }
  },
  "waitTimes": {
    "SHORT": 2000,
    "MEDIUM": 5000,
    "LONG": 10000
  }
}
```

### Advantages

✅ Organized by category  
✅ Easy to read and edit  
✅ Supports nested structures  
✅ No special parsing needed  
✅ IDE support with JSON schema  

### How to Edit

1. Open `src/config/testData.json`
2. Modify values directly
3. No TypeScript compilation needed
4. Changes take effect immediately on next test run

**Example: Add a new user**

```json
"new_user": {
  "username": "new_user",
  "password": "test_password"
}
```

---

## 📊 CSV Format (`testData.csv`)

### Structure

```csv
type,name,value,description
user,standard_user,standard_user:secret_sauce,Normal user account
product,BACKPACK,Sauce Labs Backpack,Backpack product name
selector,USERNAME_INPUT,[data-test="username"],Login page username input
timeout,SHORT,2000,Short wait timeout in milliseconds
```

### Columns

| Column | Purpose |
|--------|---------|
| **type** | Data type (user, product, selector, timeout) |
| **name** | Key name (e.g., standard_user) |
| **value** | Data value (for users: username:password) |
| **description** | Human-readable description |

### Advantages

✅ Spreadsheet compatible (Excel, Google Sheets)  
✅ Easy bulk editing  
✅ Good for non-technical users  
✅ Version control friendly  
✅ Can be imported/exported easily  

### How to Edit

**Option 1: In VS Code**
1. Open `src/config/testData.csv`
2. Edit directly in text format
3. Save the file

**Option 2: In Excel/Google Sheets**
1. Open `testData.csv` in Excel
2. Edit as a spreadsheet
3. Save as CSV
4. Replace file in project

**Example: Add a new product**

```csv
product,NEW_ITEM,New Product Name,Description of new product
```

---

## 🔄 How Tests Use the Data

### Current Setup (Automatic)

```typescript
// In tests, you use it the same way:
import { TEST_USERS, PRODUCT_NAMES, SELECTORS, WAIT_TIMES } from '../src/config/testData';

// The TypeScript loads from JSON automatically
await loginPage.login(
  TEST_USERS.standard_user.username,
  TEST_USERS.standard_user.password
);
```

### Behind the Scenes

```
testData.ts (imports from)
    ↓
testData.json (contains actual data)
    ↓
Tests use the data (no changes needed)
```

---

## 🛠️ Using the Data Loader Utility

### Load from JSON

```typescript
import { loadTestDataFromJson } from '../src/utils/dataLoader';

const data = loadTestDataFromJson();
console.log(data.testUsers);
```

### Load from CSV

```typescript
import { loadTestDataFromCsv } from '../src/utils/dataLoader';

const data = loadTestDataFromCsv();
console.log(data.users);
```

### Merge Both Formats

```typescript
import { 
  loadTestDataFromJson, 
  loadTestDataFromCsv,
  mergeTestData 
} from '../src/utils/dataLoader';

const jsonData = loadTestDataFromJson();
const csvData = loadTestDataFromCsv();
const merged = mergeTestData(jsonData, csvData);
```

### Export Data

```typescript
import { exportTestDataAsJson, exportTestDataAsCsv } from '../src/utils/dataLoader';

// Export as JSON
const jsonString = exportTestDataAsJson(data);

// Export as CSV
const csvString = exportTestDataAsCsv(data);
```

---

## 📝 Example Workflows

### Scenario 1: Add New Test User

**Step 1: Edit JSON**
```json
"new_tester": {
  "username": "new_tester",
  "password": "test123"
}
```

**Step 2: Update Test**
```typescript
await loginPage.login(
  TEST_USERS.new_tester.username,
  TEST_USERS.new_tester.password
);
```

**No TypeScript recompile needed!**

---

### Scenario 2: Update Selector (Element Changed)

**Step 1: Edit JSON**
```json
"LOGIN_BUTTON": "[data-test=\"new-login-button\"]"
```

**Step 2: Tests automatically use new selector**

No code changes needed!

---

### Scenario 3: Bulk Update from Excel

1. Open `testData.csv` in Excel
2. Make changes in spreadsheet
3. Save as CSV
4. Replace `testData.csv` in project
5. Run tests - they automatically use new data

---

## 🔀 CSV to JSON Conversion

### Using Python Script

```python
import csv
import json

def csv_to_json(csv_file, json_file):
    data = {
        'testUsers': {},
        'productNames': {},
        'selectors': {},
        'waitTimes': {}
    }
    
    with open(csv_file, 'r') as f:
        reader = csv.reader(f)
        next(reader)  # Skip header
        
        for row in reader:
            data_type, name, value, desc = row
            
            if data_type == 'user':
                user, pwd = value.split(':')
                data['testUsers'][name] = {'username': user, 'password': pwd}
            elif data_type == 'product':
                data['productNames'][name] = value
            elif data_type == 'selector':
                if name not in data['selectors']:
                    data['selectors'][name] = value
            elif data_type == 'timeout':
                data['waitTimes'][name] = int(value)
    
    with open(json_file, 'w') as f:
        json.dump(data, f, indent=2)

csv_to_json('testData.csv', 'testData.json')
```

---

## 📊 Comparison: JSON vs CSV

| Feature | JSON | CSV |
|---------|------|-----|
| Human Readable | ✓ | ✓ |
| Nested Data | ✓ | Limited |
| Spreadsheet Edit | ✗ | ✓ |
| IDE Support | ✓ | ✓ |
| Parsing Speed | Fast | Slower |
| File Size | Smaller | Larger |
| Version Control | Good | Good |

---

## ✅ Best Practices

### Do's
✅ Keep JSON as primary source  
✅ Keep CSV as backup/alternative  
✅ Use descriptive names  
✅ Document changes  
✅ Use version control  
✅ Back up before bulk edits  

### Don'ts
✗ Edit both simultaneously  
✗ Use special characters without escaping  
✗ Break JSON syntax  
✗ Change file names  
✗ Edit while tests running  

---

## 🔍 Validation

### Validate JSON

```bash
# Using Node.js
node -e "console.log(JSON.parse(require('fs').readFileSync('src/config/testData.json', 'utf-8')))"
```

### Validate CSV

- Open in Excel
- Check for missing values
- Verify commas properly escaped

---

## 📞 Troubleshooting

### Problem: JSON Parse Error

**Solution:**
```bash
# Format JSON correctly
npx prettier --write src/config/testData.json
```

### Problem: CSV Not Loading

**Check:**
1. File encoding is UTF-8
2. No special characters in values
3. Proper comma separation
4. No empty rows

### Problem: Tests Show Old Data

**Solution:**
```bash
# Clear cache and reload
npm run test:smoke -- --no-cache
```

---

## 🎯 Summary

You now have three ways to manage test data:

1. **JSON** - Recommended, structured format
2. **CSV** - For spreadsheet editing
3. **TypeScript** - Automatic loading from JSON

**Tests don't need to change** - just update the JSON or CSV files and your tests use the new data immediately!

**No recompilation needed. No code changes required. Just update the data files.**
