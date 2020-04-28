import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs'

import Button from 'app/components/core/Button'
import Copy from 'app/components/core/icons/Copy'

export default {
  title: 'Button',
  component: Button,
  decorators: [withKnobs],
  parameters: {
    notes:
      `The "Button" component has a "Base Button" componenent that accepts the small and opacity properties.
      From this base component a new one is created for each variant of it, alongside a main file to export it.

      This component is then imported on the style file of other components for further edition not provided by the available props.

      Also worth noting that when disabled, some variants will still show visual feedback despite being disabled.

      I believe it's possible to have a single exported component that will use less lines, work more consistantly and have the same
      if not more costumization options through passed properties.`,
  },
}

const options = {
  range: false,
  min: 0.1,
  max: 1,
  step: 0.1,
}

export const Common = () => (
  <Button
    disabled={boolean('Disabled', false)}
    small={boolean('Small', false)}
    onClick={action('clicked')}
    opacity={number('opacity', 1, options)}
  >
    {text('Label', 'Common Button')}
  </Button>
)

export const Borderless = () => (
  <Button
    variant='borderless'
    disabled={boolean('Disabled', false)}
    small={boolean('Small', false)}
    onClick={action('clicked')}
    opacity={number('opacity', 1, options)}
  >
    {text('Label', 'Borderless Button')}
  </Button>
)

export const Outlined = () => (
  <Button
    variant='outlined'
    disabled={boolean('Disabled', false)}
    small={boolean('Small', false)}
    onClick={action('clicked')}
    opacity={number('opacity', 1, options)}
  >
    {text('Label', 'Outlined Button')}
  </Button>
)

export const Text = () => (
  <Button
    variant='text'
    disabled={boolean('Disabled', false)}
    small={boolean('Small', false)}
    onClick={action('clicked')}
    opacity={number('opacity', 1, options)}
  >
    {text('Label', 'Text Button')}
  </Button>
)

export const Icon = () => (
  <Button
    variant='icon'
    disabled={boolean('Disabled', false)}
    small={boolean('Small', false)}
    icon={<Copy />}
    onClick={action('clicked')}
    opacity={number('opacity', 1, options)}
  >
    {text('Label', 'Icon Button')}
  </Button>
)
