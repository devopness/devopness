// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, text, boolean } from '@storybook/addon-knobs'

// import Container from '../Forms/Container'
// import Label from '../Forms/Label'
// import Input from '../Forms/Input'

// export const Default = () => {
//   const withErrorState = boolean('Error State', true)
//   const defaultError = withErrorState ? { type: 'required' } : null

//   return (
//     <Container>
//       <Label value='Input' />
//       <Input
//         name='name'
//         type='text'
//         placeholder={text('Placeholder', 'Description input')}
//         error={defaultError}
//       />
//     </Container>
//   )
// }

// export const MessageError = () => {
//   const withErrorState = boolean('Error State', true)
//   const defaultError = withErrorState ? { message: text('Error message', '*Please enter a value for this field') } : null

//   return (
//     <Container>
//       <Label value='Input' />
//       <Input
//         name='name'
//         type='text'
//         placeholder={text('Placeholder', 'Description input')}
//         error={defaultError}
//       />
//     </Container>
//   )
// }

// storiesOf('Components/ErrorMessage', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('MessageError', () => <MessageError />)

export {}
