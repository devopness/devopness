import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, boolean, text, radios } from '@storybook/addon-knobs'

import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'

import { getColor } from '../../app/helpers/theme'
import Button, { ButtonType } from '.'

export default {
  title: 'Button',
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

  const typeSizeDefault = undefined

  const optionsSize = {
    'Default': undefined,
    'Medium': 'medium'
  }

  const typeSize = radios('Size', optionsSize, typeSizeDefault)

  const buttonTypeDefault = undefined

  const optionsTypeSize: Record<string, any> = {
    'Default': undefined,
    'Outlined Secondary': ButtonType.OutlinedSecondary,
    'Outlined Auxiliary': ButtonType.OutlinedAuxiliary,
    'Border Less': ButtonType.Borderless,
  }

  const buttonType = radios('Type Button', optionsTypeSize, buttonTypeDefault)

  const defaultValue = undefined

  const optionsIconOrLoading = {
    'Default': undefined,
    'Icon': 'icon',
    'Loading': 'loading',
  }

  const iconOrLoading = radios('Add icon or loading', optionsIconOrLoading, defaultValue)

  const color = text('Color', getColor('white'))
  const backgroundColor = text('Background color', getColor('primary'))
  const borderColor = text('Border color', getColor('primary'))

  return (
    <Grid container className={classes.root}>
      <Grid item xs={3}>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize={typeSize}
            buttonType={buttonType}
            disabled={isDisabled}
            onClick={action('clicked')}
            icon={(iconOrLoading === 'icon' && 'leftArrow') || undefined}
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
            buttonType={ButtonType.OutlinedSecondary}
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType={ButtonType.OutlinedSecondary}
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
            buttonType={ButtonType.OutlinedAuxiliary}
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            buttonType={ButtonType.OutlinedAuxiliary}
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
            buttonType={ButtonType.Borderless}
            disabled={isDisabled}
            onClick={action('clicked')}
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize='medium'
            buttonType={ButtonType.Borderless}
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
            color={getColor('white')}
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
            color={getColor('white')}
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

  const typeOrientationDefault = 0
  const optionsOrientation: Record<string, number> = { 'Left': 0, 'Right': 1 }
  const revertOrientation = radios('Orientation', optionsOrientation, typeOrientationDefault)

  const buttonLabel = text('Label', 'Default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={6}>
        <Grid container justify='center' className={classes.root}>
          <Button
            revertOrientation={revertOrientation ? true : false}
            disabled={isDisabled}
            onClick={action('clicked')}
            icon='leftArrow'
          >
            {buttonLabel}
          </Button>
        </Grid>
        <Grid container justify='center' className={classes.root}>
          <Button
            revertOrientation={revertOrientation ? true : false}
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
