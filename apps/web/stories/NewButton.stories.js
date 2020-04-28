import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, text, boolean } from '@storybook/addon-knobs'
import styled from 'styled-components'

import Button from 'app/components/core/newButton'
import Icon from 'app/components/core/Icon'

export default {
  title: 'New Button',
  component: Button,
  decorators: [withKnobs],
}

const Grid = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  b {
    font-size: 18px;
    font-family: 'Montserrat', sans-serif;
    padding: 20px 0;
  }

  >Button {
    width: fit-content;
    margin: 20px 0;
  }
`

export const Default = () => (
  <Grid>
    <b>Any colors from the theme can be passed as a "color" property</b>
    <Button
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      {text('Label', 'Default')}
    </Button>
    <Button
      color='error'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Danger
    </Button>
    <Button
      color='success'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Success
    </Button>
    <Button
      color='running'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Running
    </Button>
    <Button
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      <Icon brand size={1} name='github' /> Github
    </Button>
  </Grid>
)

export const Outlined = () => (
  <Grid>
    <b>Any colors from the theme can be passed as a "color" property</b>
    <Button
      type='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      {text('Label', 'Default')}
    </Button>
    <Button
      color='error'
      type='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Danger
    </Button>
    <Button
      color='success'
      type='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Success
    </Button>
    <Button
      color='running'
      type='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Running
    </Button>
    <Button
      type='outlined'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      <Icon brand size={1} name='github' /> Github
    </Button>
  </Grid>
)

export const Borderless = () => (
  <Grid>
    <b>Any colors from the theme can be passed as a "color" property</b>
    <Button
      type='borderless'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      {text('Label', 'Default')}
    </Button>
    <Button
      color='error'
      type='borderless'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Danger
    </Button>
    <Button
      color='success'
      type='borderless'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Success
    </Button>
    <Button
      color='running'
      type='borderless'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      Running
    </Button>
    <Button
      type='borderless'
      disabled={boolean('Disabled', false)}
      small={boolean('Small', false)}
      onClick={action('clicked')}
    >
      <Icon brand size={1} name='github' /> Github
    </Button>
  </Grid>
)
