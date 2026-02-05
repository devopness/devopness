import type { NextConfig } from 'next'

// Determine if we are running on a development server so we can adjust the output setting accordingly
const isRunningOnDevServer = process.env.NODE_ENV === 'development'

const nextConfig: NextConfig = {
  output: isRunningOnDevServer ? undefined : 'export', // Static export for non-local development environments
  distDir: 'build', // Custom build directory
  trailingSlash: true,
  typescript: {
    // TODO: WARNING - The legacy webapp has several (400+) typescript errors that need to be
    // fixed. Those errors are being ignored for now to allow production builds to complete
    // successfully while we work on migrating the legacy webapp to NextJS and fixing those
    // typescript errors.
    ignoreBuildErrors: true, // Allows production builds to successfully complete even if there are typescript errors.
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
