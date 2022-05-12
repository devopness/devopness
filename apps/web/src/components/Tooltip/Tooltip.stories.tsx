// import React from 'react'
// import Button from '@material-ui/core/Button'
// import Grid from '@material-ui/core/Grid'
// import styled from 'styled-components'
// import { storiesOf } from '@storybook/react'
// import { text, withKnobs } from '@storybook/addon-knobs'

// import Tooltip from './'

// import { getColor } from '../../helpers/theme'

// const TooltipGridCenter = styled.div`
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;

//   h3 {
//     font-family: Roboto, sans-serif;
//     vertical-align: middle;
//   }

//   div {
//     max-width: 400px;
//   }
// `

// const titleValue = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'

// export const Default = () => (
//   <TooltipGridCenter>
//     <h3>Simple Tooltip</h3>
//     <div>
//       <Tooltip title={titleValue} enableOnlyWithEllipsisPoints>
//         {titleValue}
//       </Tooltip>
//     </div>
//   </TooltipGridCenter>
// )

// export const TooltipPositions = () => (
//   <TooltipGridCenter>
//     <h3>Tooltip Placement</h3>
//     <Grid container justify='center'>
//       <Grid item>
//         <Tooltip title='top-start' placement='top-start'>
//           <Button>top-start</Button>
//         </Tooltip>
//         <Tooltip title='top' placement='top'>
//           <Button>top</Button>
//         </Tooltip>
//         <Tooltip title='top-end' placement='top-end'>
//           <Button>top-end</Button>
//         </Tooltip>
//       </Grid>
//     </Grid>
//     <Grid container justify='center'>
//       <Grid item xs={6}>
//         <Tooltip title='left-start' placement='left-start'>
//           <Button>left-start</Button>
//         </Tooltip>
//         <br />
//         <Tooltip title='left' placement='left'>
//           <Button>left</Button>
//         </Tooltip>
//         <br />
//         <Tooltip title='left-end' placement='left-end'>
//           <Button>left-end</Button>
//         </Tooltip>
//       </Grid>
//       <Grid item container xs={6} alignItems='flex-end' direction='column'>
//         <Grid item>
//           <Tooltip title='right-start' placement='right-start'>
//             <Button>right-start</Button>
//           </Tooltip>
//         </Grid>
//         <Grid item>
//           <Tooltip title='right' placement='right'>
//             <Button>right</Button>
//           </Tooltip>
//         </Grid>
//         <Grid item>
//           <Tooltip title='right-end' placement='right-end'>
//             <Button>right-end</Button>
//           </Tooltip>
//         </Grid>
//       </Grid>
//     </Grid>
//     <Grid container justify='center'>
//       <Grid item>
//         <Tooltip title='bottom-start' placement='bottom-start'>
//           <Button>bottom-start</Button>
//         </Tooltip>
//         <Tooltip title='bottom' placement='bottom'>
//           <Button>bottom</Button>
//         </Tooltip>
//         <Tooltip title='bottom-end' placement='bottom-end'>
//           <Button>bottom-end</Button>
//         </Tooltip>
//       </Grid>
//     </Grid>
//   </TooltipGridCenter>
// )

// const CustomTooltipBoxList = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
// `

// const CustomTooltipBoxItem = styled.span`
//   width: 100%;
//   color: ${getColor('white')};
//   font-family: Roboto;
// `

// const tooltipHtml = (
//   <CustomTooltipBoxList>
//     <CustomTooltipBoxItem>Item 1</CustomTooltipBoxItem>
//     <CustomTooltipBoxItem>Item 2</CustomTooltipBoxItem>
//     <CustomTooltipBoxItem>Item 3</CustomTooltipBoxItem>
//   </CustomTooltipBoxList>
// )

// const CustomTooltipCircleText = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;

//   width: 24px;
//   height: 24px;
//   background-color: ${getColor('white')};
//   border: 1px solid ${getColor('stroke')};
//   border-radius: 50%;
//   cursor: pointer;
// `

// export const CustomTooltip = () => (
//   <TooltipGridCenter>
//     <h3>Tooltip List items</h3>
//     <div>
//       <Tooltip
//         placement='bottom'
//         title={tooltipHtml}
//         styles={{
//           backgroundColor: text('TooltipBackgroundColor', getColor('environment'))
//         }}
//       >
//         <CustomTooltipCircleText>3</CustomTooltipCircleText>
//       </Tooltip>
//     </div>
//   </TooltipGridCenter>
// )

// storiesOf('Tooltip', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Tooltip Positions', () => <TooltipPositions />)
//   .add('Custom Tooltip', () => <CustomTooltip />)

export {}
