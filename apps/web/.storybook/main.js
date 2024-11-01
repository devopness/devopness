module.exports = {
  core: {
    builder: 'parcel-builder-storybook',
  },
  stories: [
    '../src/**/*.stories.{js,jsx,ts,tsx}',
  ],
  addons: [
    '@storybook/addon-actions',
    '@storybook/addon-links',
    '@storybook/addon-notes/register',
    '@storybook/addon-controls',
    '@storybook/addon-docs',
  ],
}
