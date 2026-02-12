import type { NextConfig } from 'next'

// Determine if we are running on a development server so we can adjust the output
// and distDir settings accordingly
const isRunningOnDevServer =
  process.env.NEXT_PUBLIC_ENVIRONMENT === 'development'

const nextConfig: NextConfig = {
  output: isRunningOnDevServer ? undefined : 'export', // Static export for non-local development environments
  // Custom build directory except 'public'
  // because in Next.js, the public folder is used by Next.js to serve static assets.
  // See: https://nextjs.org/docs/messages/can-not-output-to-public
  distDir: process.env.NEXT_PUBLIC_DESTINATION_DIRECTORY ?? 'build',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: false, // Set to 'true' to allows production builds to successfully complete even if there are typescript errors.
  },
  compiler: {
    styledComponents: true, // Enable styled-components SWC transform
  },
  pageExtensions: [
    'module.tsx',
    'module.jsx',
  ], // Only recognize these file extensions as pages
  rewrites: async () => [
    {
      source: '/:path*',
      destination: '/',
    },
  ], // Rewrite all unmatched routes to the root to allow Tanstack Router to handle them
}

export default nextConfig
