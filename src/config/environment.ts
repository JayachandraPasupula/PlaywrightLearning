import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Environment Configuration Manager
 * Loads environment-specific configurations from .env files
 */

interface EnvironmentConfig {
  environment: string;
  baseUrl: string;
  headless: boolean;
  slowMo: number;
  timeout: number;
  retries: number;
  workers: number;
  screenshotOnFailure: boolean;
  videoOnFailure: boolean;
  traceOnFailure: boolean;
  headed: boolean;
  channel: string;
  debug: boolean;
  verbose: boolean;
}

/**
 * Parse .env file and return object with key-value pairs
 */
function parseEnvFile(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Environment file not found: ${filePath}`);
  }

  const envContent = fs.readFileSync(filePath, 'utf-8');
  const envVariables: Record<string, string> = {};

  envContent.split('\n').forEach((line) => {
    // Skip empty lines and comments
    if (!line.trim() || line.trim().startsWith('#')) {
      return;
    }

    const [key, ...valueParts] = line.split('=');
    if (key && key.trim()) {
      envVariables[key.trim()] = valueParts.join('=').trim();
    }
  });

  return envVariables;
}

/**
 * Convert string values to appropriate types
 */
function parseValue(value: string, key: string): string | number | boolean {
  if (value === '') return '';
  if (value.toLowerCase() === 'true') return true;
  if (value.toLowerCase() === 'false') return false;
  if (!isNaN(Number(value))) return Number(value);
  return value;
}

/**
 * Load environment configuration from .env file
 * Priority: NODE_ENV > process.argv > default (development)
 */
export function loadEnvironmentConfig(): EnvironmentConfig {
  let environment = process.env.NODE_ENV || 'development';

  // Check command line arguments for --env flag
  const envArgIndex = process.argv.findIndex((arg) => arg === '--env');
  if (envArgIndex !== -1 && process.argv[envArgIndex + 1]) {
    environment = process.argv[envArgIndex + 1];
  }

  // Determine .env file path
  const rootDir = path.resolve(__dirname, '..');
  let envFile: string;

  switch (environment) {
    case 'staging':
      envFile = path.join(rootDir, '.env.staging');
      break;
    case 'production':
      envFile = path.join(rootDir, '.env.production');
      break;
    case 'test':
      envFile = path.join(rootDir, '.env.test');
      break;
    case 'development':
    default:
      envFile = path.join(rootDir, '.env.development');
      break;
  }

  // Parse .env file
  const envVars = parseEnvFile(envFile);

  // Build configuration object
  const config: EnvironmentConfig = {
    environment: (envVars.ENVIRONMENT as string) || environment,
    baseUrl: (envVars.BASE_URL as string) || 'https://www.saucedemo.com/',
    headless: parseValue(envVars.HEADLESS || 'true', 'HEADLESS') as boolean,
    slowMo: parseValue(envVars.SLOW_MO || '0', 'SLOW_MO') as number,
    timeout: parseValue(envVars.TIMEOUT || '30000', 'TIMEOUT') as number,
    retries: parseValue(envVars.RETRIES || '0', 'RETRIES') as number,
    workers: parseValue(envVars.WORKERS || '4', 'WORKERS') as number,
    screenshotOnFailure: parseValue(envVars.SCREENSHOT_ON_FAILURE || 'true', 'SCREENSHOT_ON_FAILURE') as boolean,
    videoOnFailure: parseValue(envVars.VIDEO_ON_FAILURE || 'false', 'VIDEO_ON_FAILURE') as boolean,
    traceOnFailure: parseValue(envVars.TRACE_ON_FAILURE || 'false', 'TRACE_ON_FAILURE') as boolean,
    headed: parseValue(envVars.HEADED || 'false', 'HEADED') as boolean,
    channel: (envVars.CHANNEL as string) || '',
    debug: parseValue(envVars.DEBUG || 'false', 'DEBUG') as boolean,
    verbose: parseValue(envVars.VERBOSE || 'false', 'VERBOSE') as boolean,
  };

  return config;
}

/**
 * Get current environment name
 */
export function getCurrentEnvironment(): string {
  return process.env.NODE_ENV || 'development';
}

/**
 * Get environment file path for given environment
 */
export function getEnvironmentFilePath(environment: string): string {
  const rootDir = path.resolve(__dirname, '..');
  
  switch (environment) {
    case 'staging':
      return path.join(rootDir, '.env.staging');
    case 'production':
      return path.join(rootDir, '.env.production');
    case 'test':
      return path.join(rootDir, '.env.test');
    case 'development':
    default:
      return path.join(rootDir, '.env.development');
  }
}

/**
 * Get all available environments
 */
export function getAvailableEnvironments(): string[] {
  return ['development', 'staging', 'production', 'test'];
}

/**
 * Print current environment configuration (for debugging)
 */
export function printEnvironmentConfig(config: EnvironmentConfig): void {
  console.log('\n📋 Environment Configuration:');
  console.log('================================');
  console.log(`Environment: ${config.environment}`);
  console.log(`Base URL: ${config.baseUrl}`);
  console.log(`Headless: ${config.headless}`);
  console.log(`Slow Motion: ${config.slowMo}ms`);
  console.log(`Timeout: ${config.timeout}ms`);
  console.log(`Retries: ${config.retries}`);
  console.log(`Workers: ${config.workers}`);
  console.log(`Screenshots on Failure: ${config.screenshotOnFailure}`);
  console.log(`Videos on Failure: ${config.videoOnFailure}`);
  console.log(`Traces on Failure: ${config.traceOnFailure}`);
  console.log(`Debug Mode: ${config.debug}`);
  console.log('================================\n');
}

export type { EnvironmentConfig };
