import type { NextConfig } from "next";
import CopyPlugin from 'copy-webpack-plugin';
import path from 'path';

/**
 * Validate required environment variables at build time
 */
function validateEnv() {
  const requiredEnvVars: string[] = [
  ];

  const missing = requiredEnvVars.filter(
    (envVar) => !process.env[envVar]
  );

  if (missing.length > 0) {
    console.warn(
      `Warning: Missing environment variables: ${missing.join(', ')}\n` +
      `   Please check your .env.local or Docker configuration.`
    );
  }
}

// Run validation
validateEnv();

const nextConfig: NextConfig = {
  output: "standalone",

  // Subpath deployment support (e.g., /group02 behind Traefik)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || undefined,

  // Explicitly expose public environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || '',
    NEXT_PUBLIC_CESIUM_ION_TOKEN: process.env.NEXT_PUBLIC_CESIUM_ION_TOKEN || '',
    NEXT_PUBLIC_SPECKLE_PROJECT_ID: process.env.NEXT_PUBLIC_SPECKLE_PROJECT_ID || '',
    NEXT_PUBLIC_SPECKLE_MODEL_IDS: process.env.NEXT_PUBLIC_SPECKLE_MODEL_IDS || '',
    NEXT_PUBLIC_SPECKLE_TOKEN: process.env.NEXT_PUBLIC_SPECKLE_TOKEN || '',
  },

  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },

  // Transpile packages that need it (including @speckle for #lodash resolution)
  transpilePackages: ['cesium', 'resium', '@react-three/fiber', '@react-three/drei', 'three', '@speckle/viewer', '@speckle/shared'],

  // Fix for @speckle/viewer and Cesium
  webpack: (config, { isServer, webpack }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '#lodash': 'lodash-es',
    };

    // Add 'import' condition so webpack's ImportsFieldPlugin resolves
    // #lodash → lodash-es via @speckle/shared's package.json "imports" field
    if (!config.resolve.conditionNames) config.resolve.conditionNames = [];
    if (!config.resolve.conditionNames.includes('import')) {
      config.resolve.conditionNames.push('import');
    }

    // Safety net: intercept #lodash before the resolver pipeline
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^#lodash$/, 'lodash-es')
    );

    // Cesium configuration - only on client side
    if (!isServer) {
      // Copy Cesium assets to public folder
      config.plugins.push(
        new CopyPlugin({
          patterns: [
            {
              from: path.join(process.cwd(), 'node_modules/cesium/Build/Cesium/Workers'),
              to: path.join(process.cwd(), 'public/cesium/Workers'),
              noErrorOnMissing: true,
            },
            {
              from: path.join(process.cwd(), 'node_modules/cesium/Build/Cesium/ThirdParty'),
              to: path.join(process.cwd(), 'public/cesium/ThirdParty'),
              noErrorOnMissing: true,
            },
            {
              from: path.join(process.cwd(), 'node_modules/cesium/Build/Cesium/Assets'),
              to: path.join(process.cwd(), 'public/cesium/Assets'),
              noErrorOnMissing: true,
            },
            {
              from: path.join(process.cwd(), 'node_modules/cesium/Build/Cesium/Widgets'),
              to: path.join(process.cwd(), 'public/cesium/Widgets'),
              noErrorOnMissing: true,
            },
          ],
        })
      );
    }

    return config;
  },

  // Turbopack configuration for #lodash alias (Node.js subpath imports)
  turbopack: {
    resolveAlias: {
      '#lodash': 'lodash-es',
      '#lodash/get': 'lodash-es/get',
      '#lodash/isObjectLike': 'lodash-es/isObjectLike',
      '#lodash/isString': 'lodash-es/isString',
    },
  },
};

export default nextConfig;
