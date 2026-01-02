# Multi-Environment Setup Guide

## Overview

This automation framework supports running tests across multiple environments: **Development**, **Staging**, **Production**, and **Test**. Each environment has its own configuration file and specific settings optimized for that environment's purpose.

## Environment Files

### 📁 File Structure

```
PlaywrightLearning/
├── .env.development      # Local development environment
├── .env.staging          # Staging/QA environment
├── .env.production       # Production environment (real site)
├── .env.test            # Local test/mock environment
├── .env.example         # Template for creating new environments
└── src/config/
    └── environment.ts   # Environment configuration loader
```

## Environments Explained

### 1️⃣ Development Environment (.env.development)

**Purpose:** Local development and debugging

**Characteristics:**
- ✅ Headless mode disabled (see browser window while testing)
- ✅ Slow motion enabled (100ms) for visual debugging
- ✅ No retries (fail fast for quick feedback)
- ✅ 4 workers (faster local execution)
- ✅ All reporting enabled (screenshots, videos, traces)

**When to use:**
- Writing and debugging new tests locally
- Testing page objects and fixtures
- Visual validation during development

**Configuration:**
```env
ENVIRONMENT=development
BASE_URL=https://www.saucedemo.com/
HEADLESS=false           # See the browser
SLOW_MO=100             # Slow down execution
TIMEOUT=30000           # 30 seconds
RETRIES=0               # Fail immediately
WORKERS=4               # Fast parallel execution
```

### 2️⃣ Staging Environment (.env.staging)

**Purpose:** Pre-production testing on staging server

**Characteristics:**
- ✅ Headless mode enabled (no visual output)
- ✅ Normal speed (no slow motion)
- ✅ Moderate timeouts (45 seconds)
- ✅ 1 retry on failure (handle flaky tests)
- ✅ 2 workers (balanced load on staging server)
- ✅ Screenshots and videos enabled

**When to use:**
- Final QA validation before production
- Testing complete workflows on staging server
- Verifying fixes in pre-production environment
- Building confidence in test reliability

**Configuration:**
```env
ENVIRONMENT=staging
BASE_URL=https://staging-saucedemo.example.com/
HEADLESS=true           # No visual output
SLOW_MO=0              # Normal speed
TIMEOUT=45000          # 45 seconds
RETRIES=1              # Retry once
WORKERS=2              # Lighter load
```

### 3️⃣ Production Environment (.env.production)

**Purpose:** Production monitoring and verification

**Characteristics:**
- ✅ Headless mode enabled (minimal output)
- ✅ Normal speed
- ✅ Long timeouts (60 seconds for stability)
- ✅ 2 retries (handle transient issues)
- ✅ 1 worker (minimal production load)
- ✅ Screenshots only, no videos (save bandwidth)
- ✅ No traces (save storage)

**When to use:**
- Smoke tests on production site
- Production monitoring/health checks
- Sanity verification after deployment
- Running selectively (not all tests)

**Configuration:**
```env
ENVIRONMENT=production
BASE_URL=https://www.saucedemo.com/
HEADLESS=true           # No visual output
SLOW_MO=0              # Normal speed
TIMEOUT=60000          # 60 seconds (safe for production)
RETRIES=2              # Retry for stability
WORKERS=1              # Single worker (minimal load)
VIDEO_ON_FAILURE=false # No videos (save bandwidth)
TRACE_ON_FAILURE=false # No traces (save storage)
```

### 4️⃣ Test Environment (.env.test)

**Purpose:** Local testing with test/mock server

**Characteristics:**
- ✅ Headless mode enabled
- ✅ Short timeouts (15 seconds - fast feedback)
- ✅ No retries (catch issues immediately)
- ✅ 4 workers (fast CI/CD execution)
- ✅ Debug mode enabled (verbose logging)
- ✅ All reporting enabled

**When to use:**
- Running tests in CI/CD pipeline
- Testing with mock/test server on localhost
- Quick test feedback cycle
- Automated test runs

**Configuration:**
```env
ENVIRONMENT=test
BASE_URL=http://localhost:3000/
HEADLESS=true           # CI/CD environment
SLOW_MO=0              # Fast execution
TIMEOUT=15000          # 15 seconds (quick feedback)
RETRIES=0              # Fail fast
WORKERS=4              # Parallel CI execution
DEBUG=true             # Verbose logging
```

## Configuration Parameters Explained

| Parameter | Purpose | Example Values |
|-----------|---------|-----------------|
| **ENVIRONMENT** | Name of environment | development, staging, production, test |
| **BASE_URL** | Application URL | https://www.saucedemo.com/ |
| **HEADLESS** | Run browser without UI | true, false |
| **SLOW_MO** | Slow down execution (ms) | 0, 100, 500 |
| **TIMEOUT** | Test step timeout (ms) | 15000, 30000, 60000 |
| **RETRIES** | Retry failed tests | 0, 1, 2 |
| **WORKERS** | Parallel test execution | 1, 2, 4, 8 |
| **SCREENSHOT_ON_FAILURE** | Capture screenshots | true, false |
| **VIDEO_ON_FAILURE** | Record videos | true, false |
| **TRACE_ON_FAILURE** | Collect traces | true, false |
| **DEBUG** | Enable debug logging | true, false |
| **VERBOSE** | Show environment config | true, false |

## Running Tests in Different Environments

### Using NODE_ENV

```bash
# Run tests in development (default)
npm test

# Run tests in staging environment
NODE_ENV=staging npm test

# Run tests in production
NODE_ENV=production npm test

# Run tests in test environment
NODE_ENV=test npm test
```

### Using --env flag with Playwright

```bash
# Development
npx playwright test --env development

# Staging
npx playwright test --env staging

# Production
npx playwright test --env production

# Test
npx playwright test --env test
```

### Running specific tests in specific environment

```bash
# Run only smoke tests in staging
NODE_ENV=staging npm run test:smoke

# Run only regression tests in production
NODE_ENV=production npx playwright test -g @regression

# Run cart tests in development
NODE_ENV=development npx playwright test cart
```

### Running single browser in different environment

```bash
# Run only Chrome tests in staging
NODE_ENV=staging npx playwright test --project=chromium

# Run only Firefox tests in development
npx playwright test --project=firefox
```

## npm Scripts for Environments

Add these scripts to `package.json` for convenience:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:dev": "NODE_ENV=development playwright test",
    "test:staging": "NODE_ENV=staging playwright test",
    "test:prod": "NODE_ENV=production playwright test --project=chromium -g @smoke",
    "test:test": "NODE_ENV=test playwright test",
    "test:smoke:staging": "NODE_ENV=staging playwright test -g @smoke",
    "test:regression:prod": "NODE_ENV=production playwright test -g @regression"
  }
}
```

Then run with:

```bash
npm run test:staging
npm run test:prod
npm run test:smoke:staging
```

## Best Practices

### ✅ Development Environment

```bash
# Write and debug tests
NODE_ENV=development npx playwright test --ui

# Debug specific test
NODE_ENV=development npx playwright test auth --debug

# Watch mode with headed browser
NODE_ENV=development npx playwright test --headed --workers=1
```

### ✅ Staging Environment

```bash
# Run full test suite before production
NODE_ENV=staging npm test

# Run smoke tests on staging
NODE_ENV=staging npm run test:smoke
```

### ✅ Production Environment

```bash
# Run ONLY smoke tests (minimal impact)
NODE_ENV=production npx playwright test -g @smoke --project=chromium

# Never run all tests or regression tests on production
# Never run with multiple workers
```

### ✅ Test Environment (CI/CD)

```bash
# GitHub Actions / Jenkins
NODE_ENV=test npm test

# With test results reporting
NODE_ENV=test npm test -- --reporter=html,junit,json
```

## Switching Environments Manually

### Option 1: Using environment variables

```bash
# One-time for current command
NODE_ENV=staging npm test

# Set for current shell session
export NODE_ENV=staging
npm test
npm test:smoke
# ... other commands use staging
```

### Option 2: Using .env file with dotenv

Install dotenv-cli:
```bash
npm install --save-dev dotenv-cli
```

Update package.json:
```json
{
  "scripts": {
    "test:dev": "dotenv -e .env.development -- playwright test",
    "test:staging": "dotenv -e .env.staging -- playwright test",
    "test:prod": "dotenv -e .env.production -- playwright test"
  }
}
```

Run:
```bash
npm run test:staging  # Uses .env.staging automatically
npm run test:prod    # Uses .env.production automatically
```

## Verifying Environment Configuration

Check which environment is being used:

```bash
# Add this to your test file
import { loadEnvironmentConfig, printEnvironmentConfig } from './src/config/environment';

const config = loadEnvironmentConfig();
printEnvironmentConfig(config);
```

Output example:
```
📋 Environment Configuration:
================================
Environment: staging
Base URL: https://staging-saucedemo.example.com/
Headless: true
Slow Motion: 0ms
Timeout: 45000ms
Retries: 1
Workers: 2
Screenshots on Failure: true
Videos on Failure: true
Traces on Failure: true
Debug Mode: false
================================
```

## Creating Custom Environments

To add a new environment (e.g., QA):

1. **Create .env.qa file:**
```env
ENVIRONMENT=qa
BASE_URL=https://qa-saucedemo.example.com/
HEADLESS=true
SLOW_MO=0
TIMEOUT=40000
RETRIES=1
WORKERS=2
SCREENSHOT_ON_FAILURE=true
VIDEO_ON_FAILURE=true
TRACE_ON_FAILURE=false
DEBUG=false
VERBOSE=false
```

2. **Run tests:**
```bash
NODE_ENV=qa npm test
```

3. **Update environment loader** (optional, if not using NODE_ENV):
Edit `src/config/environment.ts` and add `qa` case to `loadEnvironmentConfig()` function.

## Common Scenarios

### Scenario 1: Local Development
```bash
# Write/debug tests locally
NODE_ENV=development npm test -- --ui --debug

# All tests run with visible browser
# Slow motion enabled for easy debugging
# Full screenshots and videos captured
```

### Scenario 2: Pre-Production Validation
```bash
# Full test suite on staging server
NODE_ENV=staging npm test

# Before deployment to production
# Test complete workflows
# Verify all features work as expected
```

### Scenario 3: Production Health Check
```bash
# Daily smoke tests on production
NODE_ENV=production npx playwright test -g @smoke

# Only critical paths
# Single browser (Chrome)
# Minimal impact on production server
```

### Scenario 4: CI/CD Pipeline
```yaml
# GitHub Actions example
- name: Run tests
  run: NODE_ENV=test npm test
  
- name: Publish results
  run: npm run test:report
```

## Troubleshooting

### ❌ Wrong environment being used?

Check:
```bash
# See which environment is loaded
NODE_ENV=staging npx playwright test --verbose
```

### ❌ .env file not found?

Ensure files exist:
```bash
ls -la .env.*
# Output should show:
# .env.development
# .env.staging
# .env.production
# .env.test
```

### ❌ BASE_URL not correct?

Check the .env file for that environment:
```bash
# View current environment config
cat .env.staging

# Update BASE_URL if needed
# IMPORTANT: Update must match target server
```

### ❌ Tests timing out?

Increase TIMEOUT in the .env file:
```env
TIMEOUT=60000  # Increase from 30000
```

### ❌ Too many/too few workers?

Adjust WORKERS setting:
```env
WORKERS=2      # Reduce from 4 if server overloaded
WORKERS=8      # Increase for CI/CD if available
```

## Summary

| Environment | Use Case | Key Setting | Command |
|-------------|----------|-------------|---------|
| **Development** | Write/debug tests | Headless=false | NODE_ENV=development npm test |
| **Staging** | Pre-production validation | Retries=1 | NODE_ENV=staging npm test |
| **Production** | Health checks | Smoke only | NODE_ENV=production npx playwright test -g @smoke |
| **Test** | CI/CD pipeline | Fast/headless | NODE_ENV=test npm test |

For more information, see:
- [README.md](README.md) - Framework overview
- [TEST_DATA_GUIDE.md](TEST_DATA_GUIDE.md) - Managing test data across environments
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Implementation details
