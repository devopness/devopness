import { create } from '@storybook/theming/create'

import { getImageAssetURLFor } from '../src/helpers/assets'

export default create({
  brandTitle: 'My custom storybook',
  brandUrl: 'https://www.devopness.com/',
  brandImage: getImageAssetURLFor('logo_devopness_alfa.png'),
  base: 'light',
})
