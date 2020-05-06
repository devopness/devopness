import React from 'react'
import styled from 'styled-components'
import { action } from '@storybook/addon-actions'
import { withKnobs, boolean, number } from '@storybook/addon-knobs'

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

const Section = styled.div`
  display: flex;
  justify-content: center;
`

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  button {
    margin: 20px 0;
  }
`

export const Contained = () => (
  <Container>
    <Button
      variant='contained'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
      background='error'
    >
      Default
    </Button>

    <Button
      variant='contained'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
      background='success'
    >
      Default
    </Button>

    <Button
      variant='contained'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
      background='running'
    >
      Default
    </Button>

    <Button
      variant='contained'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
    >
      Default
    </Button>

    <Button
      medium
      variant='contained'
    >
      Medium
    </Button>

    <Button
      small
      variant='contained'
    >
      Small
    </Button>

  </Container>
)

export const Borderless = () => (
  <Section>
    <Container>
      <Button
        variant='borderless'
        disabled={boolean('Disabled', false)}
        small={boolean('Small', false)}
        onClick={action('clicked')}
        opacity={number('opacity', 1, options)}
      >
        Default
      </Button>

      <Button
        medium
        variant='borderless'
      >
        Medium
      </Button>

      <Button
        small
        variant='borderless'
      >
        Small
      </Button>
    </Container>

    <Container>
      <Button
        variant='borderless'
        disabled={boolean('Disabled', false)}
        small={boolean('Small', false)}
        icon={<Copy />}
        onClick={action('clicked')}
        opacity={number('opacity', 1, options)}
      >
        Default
      </Button>

      <Button
        medium
        variant='borderless'
        icon={<Copy />}
      >
        Medium
      </Button>

      <Button
        small
        variant='borderless'
        icon={<Copy />}
      >
        Small
      </Button>
    </Container>
  </Section>
)

export const Outlined = () => (
  <Container>
    <Button
      variant='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
    >
      Default
    </Button>

    <Button
      medium
      variant='outlined'
    >
      Medium
    </Button>

    <Button
      small
      variant='outlined'
    >
      Small
    </Button>
  </Container>
)

export const Text = () => (
  <Container>
    <Button
      variant='text'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
    >
      Default
    </Button>

    <Button
      medium
      variant='text'
    >
      Medium
    </Button>

    <Button
      small
      variant='text'
    >
      Small
    </Button>
  </Container>
)

export const Icon = () => (
  <Container>
    <Button
      variant='icon'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      icon={<Copy />}
      onClick={action('clicked')}
      opacity={number('opacity', 1, options)}
    >
      Default
    </Button>

    <Button
      medium
      variant='icon'
      icon={<Copy />}
    >
      Medium
    </Button>

    <Button
      small
      variant='icon'
      icon={<Copy />}
    >
      Small
    </Button>
  </Container>
)
