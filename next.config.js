/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  // Optimize for the ultimate gaming experience
  compiler: {
    // Enable SWC minification for better performance
    minify: true,
    // Remove console.logs in production
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Performance optimizations for 10,000+ features
  webpack: (config, { isServer }) => {
    // Optimize bundle splitting for better loading
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
            reuseExistingChunk: true,
          },
          // Separate chunk for our massive game systems
          gameEngine: {
            name: 'game-engine',
            test: /[\\/](MegaUltimateGameSystem|UltraPerformanceEngine|QuantumAISystem)[\\/]/,
            priority: 10,
            reuseExistingChunk: true,
          },
        },
      },
    };

    return config;
  },
  // Enable experimental features for quantum performance
  experimental: {
    // Enable React 18 concurrent features
    concurrentFeatures: true,
    // Enable server components
    serverComponents: true,
    // Optimize CSS
    optimizeCss: true,
  },
  // Headers for enhanced security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;