import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, boolean, text, radios } from '@storybook/addon-knobs'

import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'

import { getColor } from 'app/helpers/theme'
import Button from '.'

export default {
  title: 'Buttons',
  component: Button,
  decorators: [withKnobs],
}

const useStyles = makeStyles((theme) => ({
  root: {
    marginTop: 40
  }
}))

export const Default = () => {
  const classes = useStyles()

  const isDisabled = boolean('Disabled', false)

  const label = text('Label', 'Default')

  const typeSizeDefault = ''
  const optionsSize = {
    'Default': '',
    'Medium': 'medium'
  }

  const typeSize = radios('Size', optionsSize, typeSizeDefault)

  const buttonTypeDefault = ''
  const optionsTypeSize = {
    'Default': '',
    'Outlined Secondary': 'outlinedSecondary',
    'Outlined Auxiliary': 'outlinedAuxiliary',
    'Border Less': 'borderless',
  }

  const buttonType = radios('Type Button', optionsTypeSize, buttonTypeDefault)

  const defaultValue = ''
  const optionsIconOrLoading = {
    'Default': '',
    'Icon': 'icon',
    'Loading': 'loading',
  }

  const iconOrLoading = radios('Add icon or loading', optionsIconOrLoading, defaultValue)

  const enableCustomization = buttonType.length === 0

  const color = enableCustomization && text('Color', getColor('white'))
  const backgroundColor = enableCustomization && text('Background color', getColor('primary'))
  const borderColor = enableCustomization && text('Border color', getColor('primary'))

  return (
    <Grid container className={classes.root}>
      <Grid item xs={3}>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize={typeSize}
            buttonType={buttonType}
            disabled={isDisabled}
            onClick={action('clicked')}
            icon={iconOrLoading === 'icon' && 'leftArrow'}
            loading={iconOrLoading === 'loading'}

            color={color}
            backgroundColor={backgroundColor}
            borderColor={borderColor}
          >
            {label}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export const OutlinedSecondary = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType='outlinedSecondary'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType='outlinedSecondary'
            typeSize='medium'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export const OutlinedAuxiliary = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType='outlinedAuxiliary'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType='outlinedAuxiliary'
            typeSize='medium'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export const BorderLess = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType='borderless'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize='medium'
            buttonType='borderless'
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export const Loading = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            disabled={isDisabled}
            onClick={action('clicked')}
            loading
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize='medium'
            disabled={isDisabled}
            onClick={action('clicked')}
            loading
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

export const Icon = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)

  const typeOrientationDefault = false
  const optionsOrientation = { 'Left': false, 'Right': true }
  const revertOrientation = radios('Orientation', optionsOrientation, typeOrientationDefault)

  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            revertOrientation={revertOrientation}
            disabled={isDisabled}
            onClick={action('clicked')}
            icon='leftArrow'
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            revertOrientation={revertOrientation}
            typeSize='medium'
            disabled={isDisabled}
            onClick={action('clicked')}
            icon='leftArrow'
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}
