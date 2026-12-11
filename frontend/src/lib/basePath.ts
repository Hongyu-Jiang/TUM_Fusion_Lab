/**
 * Base path helper for subpath deployment (e.g., /group02)
 *
 * Next.js `basePath` auto-prefixes <Link>, <Image>, next/router, and _next/static.
 * For everything else (regular <img>, <video>, Cesium URLs, tileset URLs),
 * wrap the path with `assetUrl()`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const assetUrl = (path: string) => `${BASE_PATH}${path}`;
