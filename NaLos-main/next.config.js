/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimization: Disable SWC minification if it causes memory issues
  // Use Turbopack for faster builds in Next.js 15+
  experimental: {
    optimizePackageImports: ["lodash", "date-fns"],
  },
  
  // Production optimizations
  
  // Disable static analysis for faster builds in CI
  typescript: {
    tsconfigPath: "./tsconfig.json",
  },
};

module.exports = nextConfig;