import React, { useState } from 'react'
import { withKnobs, radios } from '@storybook/addon-knobs'
import { action } from '@storybook/addon-actions'

import Button from '../Button'

import Dropdown from '.'
import {
  Grid,
  Wrapper
} from './styled'

export default {
  title: 'Dropdown',
  component: Dropdown,
  decorators: [withKnobs],
}

export const Default = () => {
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => setAnchorEl(null)

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : ''

  const options = [
    {
      label: 'Bitbucket',
      icon: 'bitbucket',
      onClick: () => action('clicked')
    },
    {
      label: 'GitLab',
      icon: 'gitlab',
      onClick: () => action('clicked')
    },
    {
      label: 'GitHub',
      icon: 'github',
      onClick: () => action('clicked')
    },
  ]

  const typeOrientationDefault = 'left'
  const optionsOrientation: Record<string | number, number | "left" | "right" | "center"> = {
    'default': 0,
    'left': 'left',
    'right': 'right',
    'center': 'center'
  }
  const orientationDropdown = radios<number | "left" | "right" | "center">('Orientation', optionsOrientation, typeOrientationDefault)

  return (
    <Grid>
      <Wrapper>
        <Button
          aria-describedby={id}
          onClick={handleClick}
          icon={open ? 'upArrow' : 'downArrow'}
          revertOrientation
        >
          ADD SOURCE PROVIDER
        </Button>

        <Dropdown
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          items={options}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: orientationDropdown,
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: orientationDropdown,
          }}
        />
      </Wrapper>
    </Grid>
  )
}
