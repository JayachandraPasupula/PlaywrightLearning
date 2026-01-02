# Multi-Environment Quick Reference

## 🚀 Quick Start

### Run tests in different environments:

```bash
# Development (default) - Local testing with visible browser
npm test

# Staging - Full test suite on staging server
NODE_ENV=staging npm test

# Production - Only smoke tests (minimal impact)
NODE_ENV=production npm test:smoke:prod

# Test environment - CI/CD pipeline
NODE_ENV=test npm test
```

## 📋 Environment Comparison

```
Development     Staging        Production      Test
─────────────────────────────────────────────────────
❌ Headless     ✅ Headless    ✅ Headless     ✅ Headless
🌐 Visible      ⚡ Fast        ⚡ Fast         ⚡ Fast
⏱️ 100ms slow   0ms slow       0ms slow        0ms slow
⏰ 30s timeout  45s timeout    60s timeout     15s timeout
🔁 0 retries    1 retry        2 retries       0 retries
👥 4 workers    2 workers      1 worker        4 workers
📸 Screenshots  📸 Screenshots 📸 Screenshots  📸 Screenshots
🎥 Videos       🎥 Videos      ❌ Videos       🎥 Videos
```

## 🎯 When to Use Each Environment

### Development
- Writing new tests
- Debugging failing tests
- Visual inspection of browser behavior
- Testing page objects and fixtures

```bash
NODE_ENV=development npm test -- --ui --headed
```

### Staging
- Full test validation before production
- Complete test suite runs
- Building confidence in tests

```bash
NODE_ENV=staging npm test
NODE_ENV=staging npm run test:smoke
```

### Production
- Health checks only (smoke tests)
- Minimal server load (1 worker)
- Single browser (Chrome)
- NEVER run full test suite

```bash
NODE_ENV=production npm run test:smoke:prod
```

### Test (CI/CD)
- Automated test runs in pipeline
- Local test server (localhost:3000)
- Fast feedback with 4 workers

```bash
NODE_ENV=test npm test
```

## 📁 Configuration Files

### .env.development
```env
ENVIRONMENT=development
BASE_URL=https://www.saucedemo.com/
HEADLESS=false          ← See the browser
SLOW_MO=100            ← Slow motion for debugging
TIMEOUT=30000
RETRIES=0
WORKERS=4
```

### .env.staging
```env
ENVIRONMENT=staging
BASE_URL=https://staging-saucedemo.example.com/
HEADLESS=true
SLOW_MO=0
TIMEOUT=45000
RETRIES=1              ← Retry once
WORKERS=2              ← Light load on staging
```

### .env.production
```env
ENVIRONMENT=production
BASE_URL=https://www.saucedemo.com/
HEADLESS=true
SLOW_MO=0
TIMEOUT=60000          ← Long timeout for stability
RETRIES=2              ← Retry twice
WORKERS=1              ← Single worker (minimal load)
VIDEO_ON_FAILURE=false ← Save bandwidth
```

### .env.test
```env
ENVIRONMENT=test
BASE_URL=http://localhost:3000/
HEADLESS=true
SLOW_MO=0
TIMEOUT=15000          ← Short timeout (fast feedback)
RETRIES=0
WORKERS=4              ← Fast parallel execution
DEBUG=true
```

## 🛠️ Common Commands

```bash
# Local development
npm test                              # Default (development)
NODE_ENV=development npm test -- --ui # With UI mode

# Staging validation
NODE_ENV=staging npm test             # Full test suite
NODE_ENV=staging npm run test:smoke   # Smoke tests only

# Production health check
NODE_ENV=production npm run test:smoke:prod  # Chrome only

# CI/CD pipeline
NODE_ENV=test npm test

# Debug a specific test
NODE_ENV=development npx playwright test auth --debug

# See current environment config
NODE_ENV=staging npx playwright test --verbose
```

## 🔑 Key Settings Explained

| Parameter | What It Does | Example |
|-----------|---|---|
| HEADLESS | Show browser window | true/false |
| SLOW_MO | Pause between actions (ms) | 0-500 |
| TIMEOUT | Max wait time per action | 15000-60000 |
| RETRIES | Retry failed tests | 0-2 |
| WORKERS | Parallel test execution | 1-8 |

## 🎨 Development Workflow

```bash
# 1. Write new test
# 2. Run with visible browser for debugging
NODE_ENV=development npm test -- --headed --workers=1

# 3. Once working, test staging
NODE_ENV=staging npm test

# 4. Before deploying, test production (smoke only)
NODE_ENV=production npm run test:smoke:prod
```

## ⚠️ Production Guidelines

✅ **DO:**
- Run only @smoke tests
- Use single browser (--project=chromium)
- Run during low-traffic hours
- Monitor test execution

❌ **DON'T:**
- Run full test suite
- Run regression tests
- Run multiple workers
- Run continuously

```bash
# ✅ Good - Minimal impact
NODE_ENV=production npx playwright test -g @smoke --project=chromium

# ❌ Bad - Too much load
NODE_ENV=production npm test
```

## 📊 Environment Loader

The framework automatically loads the correct environment based on:
1. `NODE_ENV` environment variable (preferred)
2. `--env` command line flag
3. Default to `development`

```bash
# Method 1: NODE_ENV (recommended)
NODE_ENV=staging npm test

# Method 2: Command line flag
npx playwright test --env staging

# Method 3: Default (development)
npm test
```

## 🐛 Troubleshooting

### Wrong environment?
```bash
# Check which environment is loaded
NODE_ENV=staging npx playwright test --verbose
```

### Missing .env file?
```bash
# Check files exist
ls -la .env.*

# Should see: .env.development, .env.staging, .env.production, .env.test
```

### BASE_URL not correct?
```bash
# Check the .env file
cat .env.staging

# Update BASE_URL to correct server
ENVIRONMENT=staging
BASE_URL=https://actual-staging-url.com/
```

## 📚 Full Documentation

For detailed information, see [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md)

---

**Summary:** Use `NODE_ENV` variable to switch environments. Start with development for testing, validate on staging, verify production with smoke tests only.
