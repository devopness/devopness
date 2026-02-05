import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react({
      // Enable styled-components support (matching Next.js config)
      babel: {
        plugins: [
          [
            'babel-plugin-styled-components',
            {
              displayName: true,
              fileName: true,
            },
          ],
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      // Match path aliases from tsconfig.json and webpack config
      '@components': path.resolve(__dirname, './src/components'),
      src: path.resolve(__dirname, './src'),
      app: path.resolve(__dirname, './src/app'),
      assets: path.resolve(__dirname, './src/assets'),
      '@assets': path.resolve(__dirname, './src/assets'),
      'tests-utils/custom-render': path.resolve(
        __dirname,
        './tests/custom-render.tsx'
      ),
      'tests-utils/msw': path.resolve(__dirname, './tests/msw/paths'),
      'tests-utils/server': path.resolve(__dirname, './tests/msw/server.ts'),
      '@hooks/static': path.resolve(
        __dirname,
        './src/services/hooks/static/index.ts'
      ),
    },
  },
})
