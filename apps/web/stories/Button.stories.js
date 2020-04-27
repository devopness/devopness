import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, text, boolean } from '@storybook/addon-knobs'
import styled from 'styled-components'

import Button from 'app/components/core/newButton'
import Icon from 'app/components/core/Icon'

export default {
  title: 'Button',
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

export const Default = () => {
  return (
    <Grid>
      <b>Any colors from the theme can be passed as a "color" property</b>
      <Button
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        {text('Label', 'Common')}
      </Button>
      <Button
        color='error'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Danger
      </Button>
      <Button
        color='success'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Success
      </Button>
      <Button
        color='running'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Running
      </Button>
      <Button
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        <Icon brand size={2} name='github' />
      </Button>
    </Grid>
  )
}

export const Outlined = () => {
  return (
    <Grid>
      <b>Any colors from the theme can be passed as a "color" property</b>
      <Button
        type='outlined'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        {text('Label', 'Common')}
      </Button>
      <Button
        color='error'
        type='outlined'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Danger
      </Button>
      <Button
        color='success'
        type='outlined'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Success
      </Button>
      <Button
        color='running'
        type='outlined'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Running
      </Button>
      <Button
        type='outlined'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        <Icon brand size={2} name='github' />
      </Button>
    </Grid>
  )
}

export const Borderless = () => {
  return (
    <Grid>
      <b>Any colors from the theme can be passed as a "color" property</b>
      <Button
        type='borderless'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        {text('Label', 'Common')}
      </Button>
      <Button
        color='error'
        type='borderless'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Danger
      </Button>
      <Button
        color='success'
        type='borderless'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Success
      </Button>
      <Button
        color='running'
        type='borderless'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        Running
      </Button>
      <Button
        type='borderless'
        disabled={boolean('Disabled', false)}
        onClick={action('clicked')}
      >
        <Icon brand size={2} name='github' />
      </Button>
    </Grid>
  )
}
