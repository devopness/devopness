// import React from 'react'

// import { withKnobs, boolean, text } from '@storybook/addon-knobs'

// import Container from '../Container'
// import Label from '../Label'
// import TextArea from '.'

// export default {
//   title: 'Forms/TextArea',
//   component: TextArea,
//   decorators: [withKnobs],
// }

// export const Default = (): JSX.Element => (
//   <Container>
//     <Label
//       value='Example'
//       help={boolean('Help', true)}
//       helpValue={text('Tooltip Text', 'Help here!')}
//     />
//     <TextArea
//       placeholder='Example'
//       noResize={boolean('No resize', false)}
//       readOnly={boolean('Disabled', false)}
//     />
//   </Container>
// )

// export const TextAreaError = (): JSX.Element => {
//   const withErrorState = boolean('Error State', true)
//   const defaultError = {
//     type: 'required',
//     message: text('Error message', 'Please enter a message in the textarea.')
//   }

//   return (
//     <Container>
//       <Label
//         value={text('Label', 'Example')}
//         help={boolean('Help', true)}
//         helpValue={text('Tooltip Text', 'Help here!')}
//       />
//       <TextArea
//         placeholder='Example'
//         error={withErrorState && defaultError}
//         noResize={boolean('No resize', false)}
//       />
//     </Container>
//   )
// }

export {}
