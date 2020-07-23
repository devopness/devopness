import React, { useState } from 'react'
import { withKnobs, radios } from '@storybook/addon-knobs'
import { action } from '@storybook/addon-actions'

import Button from '../Buttons'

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
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => setAnchorEl(event.currentTarget)

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleDropdownClosure = (callback) => {
    handleClose()
    if (callback) {
      callback()
    }
  }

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

  const typeOrientationDefault = false
  const optionsOrientation = { 'Left': 'left', 'Right': 'right' }
  const orientationDropdown = radios('Orientation', optionsOrientation, typeOrientationDefault)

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
          handleClickItem={handleDropdownClosure}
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
