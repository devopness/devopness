import { fileURLToPath } from 'node:url'
import path, { dirname } from 'path'
import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const config: StorybookConfig = {
  stories: [
    '../src/**/*.stories.{js,jsx,ts,tsx}',
  ],

  addons: [
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-docs'),
  ],

  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },

  typescript: {
    // Keep disabled due to TypeScript 5.9 incompatibility
    reactDocgen: false,
    check: false,
  },

  viteFinal: async (config) => {
    return mergeConfig(config, {
      resolve: {
        alias: {
          // Path aliases from tsconfig.json
          '@components': path.resolve(__dirname, '../src/components'),
          src: path.resolve(__dirname, '../src'),
          app: path.resolve(__dirname, '../src/app'),
          assets: path.resolve(__dirname, '../src/assets'),
          '@assets': path.resolve(__dirname, '../src/assets'),
          'tests-utils/custom-render': path.resolve(
            __dirname,
            '../tests/custom-render.tsx'
          ),
          'tests-utils/msw': path.resolve(__dirname, '../tests/msw/paths'),
          'tests-utils/server': path.resolve(
            __dirname,
            '../tests/msw/server.ts'
          ),
          '@hooks/static': path.resolve(
            __dirname,
            '../src/services/hooks/static/index.ts'
          ),
          // Mock Next.js and Reach Router for Storybook. See .storybook/mocks/README.md for more details.
          'next/navigation': path.resolve(
            __dirname,
            './mocks/next-navigation.ts'
          ),
          'next/link': path.resolve(__dirname, './mocks/next-link.tsx'),
          '@reach/router': path.resolve(__dirname, './mocks/reach-router.tsx'),
        },
      },
      define: {
        // Ensure process.env is defined to avoid errors when running Storybook.
        // See https://github.com/storybookjs/storybook/issues/18920#issuecomment-1310602214
        'process.env': {},
      },
    })
  },
}

export default config

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}
