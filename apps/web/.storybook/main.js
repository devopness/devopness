const path = require('path')

module.exports = {
  // Warning: when built with webpack5 Storybook web UI is pretty slow when
  // loading, test carefully before enable webpack5
  // core: {
  //   builder: 'webpack5',
  // },
  webpackFinal: async (config) => {
    // Warning: when built with webpack5 Storybook web UI is pretty slow when
    // loading, test carefully before enable webpack5
    // config.experiments.futureDefaults = false
    // config.output.hashFunction = 'xxhash64'

    config.resolve.alias = {
      src: path.resolve(__dirname, '../src/'),
      app: path.resolve(__dirname, '../src/app/'),
      assets: path.resolve(__dirname, '../src/assets/'),
    }

    config.optimization = {
      minimize: false,
      minimizer: [],
    }

    config.module.rules.push({
      test: /\.(ts|tsx)$/,
      use: [
        {
          loader: require.resolve('ts-loader'),
        },
      ],
    })

    config.resolve.extensions.push('.ts', '.tsx')

    config.resolve.modules = [
      ...(config.resolve.modules || []),

      path.resolve(__dirname, '../src'),
    ]

    return config
  },
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-actions',
    '@storybook/addon-links',
    '@storybook/addon-notes/register',
    '@storybook/addon-controls',
    '@storybook/addon-docs',
  ],
  typescript: {
    check: false,
    checkOptions: {},
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) =>
        prop.parent ? !/node_modules/.test(prop.parent.fileName) : true,
    },
  },
}
