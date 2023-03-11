// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { action } from '@storybook/addon-actions'
// import { withKnobs, boolean, text, radios } from '@storybook/addon-knobs'
// import { makeStyles } from '@material-ui/core/styles'
// import Grid from '@material-ui/core/Grid'

// import { getColor } from '../../../helpers/theme'
// import Button from '.'

// const useStyles = makeStyles(() => ({
//   root: {
//     marginTop: 40,
//   },
// }))

// export const Default = () => {
//   const classes = useStyles()

//   const isDisabled = boolean('Disabled', false)

//   const label = text('Label', 'Default')

//   const typeSizeDefault = ''
//   const optionsSize = {
//     'Default': '',
//     'Medium': 'medium'
//   }

//   const typeSize = radios('Size', optionsSize, typeSizeDefault)

//   const buttonTypeDefault = ''
//   const optionsTypeSize = {
//     'Default': '',
//     'Outlined Secondary': 'outlinedSecondary',
//     'Outlined Auxiliary': 'outlinedAuxiliary',
//     'Border Less': 'borderless',
//   }

//   const buttonType = radios('Type Button', optionsTypeSize, buttonTypeDefault)

//   const defaultValue = ''
//   const optionsIconOrLoading = {
//     'Default': '',
//     'Icon': 'icon',
//     'Loading': 'loading',
//   }

//   const iconOrLoading = radios('Add icon or loading', optionsIconOrLoading, defaultValue)

//   const enableCustomization = buttonType.length === 0

//   let color,
//     backgroundColor,
//     borderColor

//   if (enableCustomization) {
//     color = text('Color', getColor('white'))
//     backgroundColor = text('Background color', getColor('primary'))
//     borderColor = text('Border color', getColor('primary'))
//   }

//   return (
//     <Grid container className={classes.root}>
//       <Grid item xs={3}>
//         <Grid container justify='center' className={classes.root}>
//           <Button
//             type='button'
//             typeSize={typeSize}
//             buttonType={buttonType}
//             disabled={isDisabled}
//             onClick={action('clicked')}
//             icon={iconOrLoading === 'icon' ? 'leftArrow' : undefined}
//             loading={iconOrLoading === 'loading'}

//             color={color}
//             backgroundColor={backgroundColor}
//             borderColor={borderColor}
//           >
//             {label}
//           </Button>
//         </Grid>
//       </Grid>
//     </Grid>
//   )
// }

// export const Back = () => {
//   const classes = useStyles()
//   const isDisabled = boolean('Disabled', false)

//   return (
//     <Grid container className={classes.root}>
//       <Grid item xs={3}>
//         <Grid container justify='center' className={classes.root}>
//           <Button
//             type='button'
//             buttonType='outlinedAuxiliary'
//             disabled={isDisabled}
//             onClick={action('clicked')}
//             icon='leftArrow'
//           >
//             Back
//           </Button>
//         </Grid>
//       </Grid>
//     </Grid>
//   )
// }

// export const Cancel = () => {
//   const classes = useStyles()
//   const isDisabled = boolean('Disabled', false)

//   return (
//     <Grid container className={classes.root}>
//       <Grid item xs={3}>
//         <Grid container justify='center' className={classes.root}>
//           <Button
//             type='button'
//             buttonType='outlinedSecondary'
//             disabled={isDisabled}
//             onClick={action('clicked')}
//           >
//             Cancel
//           </Button>
//         </Grid>
//       </Grid>
//     </Grid>
//   )
// }

// export const Next = () => {
//   const classes = useStyles()
//   const isDisabled = boolean('Disabled', false)

//   return (
//     <Grid container className={classes.root}>
//       <Grid item xs={3}>
//         <Grid container justify='center' className={classes.root}>
//           <Button
//             type='button'
//             disabled={isDisabled}
//             onClick={action('clicked')}
//           >
//             Next
//           </Button>
//         </Grid>
//       </Grid>
//     </Grid>
//   )
// }

// export const Confirm = () => {
//   const classes = useStyles()
//   const isDisabled = boolean('Disabled', false)
//   const isLoading = boolean('Loading', false)

//   return (
//     <Grid container className={classes.root}>
//       <Grid item xs={3}>
//         <Grid container justify='center' className={classes.root}>
//           <Button
//             type='button'
//             disabled={isDisabled}
//             onClick={action('clicked')}
//             loading={isLoading}
//           >
//             Confirm
//           </Button>
//         </Grid>
//       </Grid>
//     </Grid>
//   )
// }

// storiesOf('Forms/Button', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Back', () => <Back />)
//   .add('Cancel', () => <Cancel />)
//   .add('Next', () => <Next />)
//   .add('Confirm', () => <Confirm />)

// eslint-disable-next-line storybook/default-exports
export {}
