import React from 'react'
import { action } from '@storybook/addon-actions'
import { withKnobs, boolean, text, radios, color } from '@storybook/addon-knobs'
import { storiesOf } from '@storybook/react'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'

import { getColor } from '../../helpers/theme'
import Button, { ButtonType } from '.'

const useStyles = makeStyles(() => ({
  root: {
    marginTop: 40,
  },
}))

const Default = () => {
  const classes = useStyles()

  const isDisabled = boolean('Disabled', false)

  const label = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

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

  const customizeManually = boolean('Customize manually', false)
  let buttonColor
  let backgroundColor
  let borderColor

  if (customizeManually) {
    buttonColor = color('Color', getColor('white'))
    backgroundColor = color('Background color', getColor('primary'))
    borderColor = color('Border color', getColor('primary'))
  }

  return (
    <Grid container className={classes.root}>
      <Grid item xs={3}>
        <Grid container justify='center' className={classes.root}>
          <Button
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            buttonType={buttonType}
            disabled={isDisabled}
            onClick={action('clicked')}
            icon={(iconOrLoading === 'icon' && 'leftArrow') || undefined}
            loading={iconOrLoading === 'loading'}

            color={buttonColor}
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

const Primary = () => {
  const classes = useStyles()

  const isDisabled = boolean('Disabled', false)
  const label = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={3}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            disabled={isDisabled}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
          >
            {label}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

const Secondary = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={12}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            disabled={isDisabled}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            buttonType={ButtonType.OutlinedSecondary}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

const Auxiliary = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={12}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            disabled={isDisabled}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            buttonType={ButtonType.OutlinedAuxiliary}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

const BorderLess = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)
  const buttonLabel = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

  return (
    <Grid container className={classes.root}>
      <Grid item xs={12}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            disabled={isDisabled}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            buttonType={ButtonType.Borderless}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

const Loading = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)

  const typeOrientationDefault = 'left'
  const optionsOrientation: Record<string, 'left' | any> = {
    'Loading on the left': 'left',
    'Loading on the right': 'right'
  }
  const revertOrientation = radios('Loading orientation', optionsOrientation, typeOrientationDefault)

  const buttonLabel = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Size', optionsSize, 'default')

  const buttonTypeDefault = undefined

  const optionsTypeSize: Record<string, any> = {
    'Default': undefined,
    'Outlined Secondary': ButtonType.OutlinedSecondary,
    'Outlined Auxiliary': ButtonType.OutlinedAuxiliary,
    'Border Less': ButtonType.Borderless,
  }

  const buttonType = radios('Type Button', optionsTypeSize, buttonTypeDefault)

  return (
    <Grid container className={classes.root}>
      <Grid item xs={12}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            disabled={isDisabled}
            buttonType={buttonType}
            revertOrientation={(revertOrientation !== 'left')}
            loading
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

const Icon = () => {
  const classes = useStyles()
  const isDisabled = boolean('Disabled', false)

  const buttonLabel = text('Label', 'Default')

  const optionsSize = {
    'Default': 'default',
    'Medium': 'medium'
  }
  const typeSize = radios('Button size', optionsSize, 'default')

  const optionsTypeSize: Record<string, any> = {
    'Default': undefined,
    'Outlined Secondary': ButtonType.OutlinedSecondary,
    'Outlined Auxiliary': ButtonType.OutlinedAuxiliary,
    'Border Less': ButtonType.Borderless,
  }
  const buttonType = radios('Type Button', optionsTypeSize, undefined)

  const typeOrientationDefault = 'left'
  const optionsOrientation: Record<string, 'left' | any> = {
    'Icon on the left': 'left',
    'Icon on the right': 'right'
  }
  const revertOrientation = radios('Icon orientation', optionsOrientation, typeOrientationDefault)

  const iconDefault = 'leftArrow'
  const iconOptions = {
    'Icon right arrow': 'rightArrow',
    'Icon left arrow': 'leftArrow',
  }
  const iconSelected = radios('Select icon:', iconOptions, iconDefault)

  return (
    <Grid container className={classes.root}>
      <Grid item xs={12}>
        <Grid container justify='center' className={classes.root}>
          <Button
            type='button'
            onClick={action('clicked')}
            disabled={isDisabled}
            typeSize={(typeSize !== 'default') ? typeSize : undefined}
            revertOrientation={revertOrientation !== 'left'}
            icon={iconSelected}
            buttonType={buttonType}
          >
            {buttonLabel}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  )
}

storiesOf('Components/Button', module)
  .addDecorator(withKnobs)
  .add('Default', () => <Default />)
  .add('Primary', () => <Primary />)
  .add('Secondary', () => <Secondary />)
  .add('Auxiliary', () => <Auxiliary />)
  .add('Border Less', () => <BorderLess />)
  .add('Loading', () => <Loading />)
  .add('Icon', () => <Icon />)
