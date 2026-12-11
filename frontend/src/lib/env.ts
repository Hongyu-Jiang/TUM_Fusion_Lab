/**
 * Type-safe environment variable management
 * 
 * This module provides:
 * - Runtime validation of required environment variables
 * - Type-safe access with autocomplete
 * - Clear error messages for missing variables
 * - Single source of truth for all env vars
 * 
 * @example
 * ```typescript
 * import { env } from '@/lib/env';
 * 
 * // Type-safe and validated
 * const response = await fetch(`${env.apiUrl}/api/v1/chat`);
 * ```
 */

/**
 * Get environment variable with optional fallback
 * @throws Error if variable is missing and no fallback provided
 */
function getEnvVar(key: string, fallback?: string): string {
  const value = process.env[key] || fallback;
  
  if (value === undefined || value === '') {
    throw new Error(
      `Missing required environment variable: ${key}\n` +
      `Please check your .env.local file or Docker configuration.`
    );
  }
  
  return value;
}

/**
 * Parse boolean environment variable
 */
function getBooleanEnv(key: string, fallback: boolean = false): boolean {
  const value = process.env[key];
  if (value === undefined) return fallback;
  return value === 'true' || value === '1';
}

/**
 * Application environment configuration
 * All environment variables should be accessed through this object
 */
export const env = {
  /**
   * Backend API base URL
   * @example 'http://localhost:8000' (dev) or 'http://backend:8000' (docker)
   */
  apiUrl: getEnvVar('NEXT_PUBLIC_API_URL', 'http://localhost:8000'),

  /**
   * Node environment
   */
  nodeEnv: process.env.NODE_ENV || 'development',

  /**
   * Whether app is in production mode
   */
  isProduction: process.env.NODE_ENV === 'production',

  /**
   * Whether app is in development mode
   */
  isDevelopment: process.env.NODE_ENV === 'development',

  /**
   * Speckle Model URL for IFC Viewer (iframe embed)
   * Uses public project - no authentication required
   * Set NEXT_PUBLIC_SPECKLE_MODEL_URL in .env.local file to override
   */
  speckleModelUrl: getEnvVar(
    'NEXT_PUBLIC_SPECKLE_MODEL_URL',
    'https://app.speckle.systems/projects/bca8c8ff53/models/ce541d124a'
  ),

  /**
   * Cesium Ion Access Token for 3D Tiles
   * Get your own at https://ion.cesium.com/
   * REQUIRED: Set NEXT_PUBLIC_CESIUM_ION_TOKEN in .env.local
   * Note: Accessed as getter to support Next.js 16 lazy env loading
   */
  get cesiumIonToken(): string {
    const token = process.env.NEXT_PUBLIC_CESIUM_ION_TOKEN;
    if (!token) {
      throw new Error(
        'Missing required environment variable: NEXT_PUBLIC_CESIUM_ION_TOKEN\n' +
        'Please set it in your .env.local file or Docker configuration.'
      );
    }
    return token;
  },

  // Add more environment variables here as needed
  // Example:
  // enableAnalytics: getBooleanEnv('NEXT_PUBLIC_ENABLE_ANALYTICS', false),
  // debugMode: getBooleanEnv('NEXT_PUBLIC_DEBUG_MODE', false),
} as const;

/**
 * Type export for environment configuration
 */
export type Env = typeof env;

// Validate critical variables at module load time (only in browser)
if (typeof window !== 'undefined') {
  try {
    // This will throw if any required variables are missing
    const _ = env.apiUrl;
  } catch (error) {
    console.error('Environment validation failed:', error);
  }
}
