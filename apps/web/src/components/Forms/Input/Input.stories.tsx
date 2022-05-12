// import React from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, text, boolean } from '@storybook/addon-knobs'

// import Container from '../Container'
// import Label from '../Label'
// import Input from '.'

// export const Default = () => (
//   <Container>
//     <Label value='Site' />
//     <Input
//       name='name'
//       type='text'
//       placeholder={text('Placeholder', 'www.devopness.com')}
//       publicStyle={{
//         fontStylePlaceholder: text('Placeholder font style', 'normal')
//       }}
//       disabled={boolean('Disabled', false)}
//       readOnly={boolean('Read only', false)}
//     />
//   </Container>
// )

// export const InputError = () => {
//   const withErrorState = boolean('Error State', true)
//   const defaultError = withErrorState
//     ? { type: 'required', message: text('Error message', '*You need to fill thes field') }
//     : null

//   return (
//     <Container>
//       <Label value='Site' />
//       <Input
//         name='name'
//         type='text'
//         placeholder={text('Placeholder', 'www.devopness.com')}
//         error={defaultError}
//       />
//     </Container>
//   )
// }

// export const InputNumber = () => (
//   <Container>
//     <Label value={text('Label', 'Number of process to keep')} />
//     <Input
//       name='name'
//       type='number'
//       defaultValue={1}
//       removeArrows={boolean('Remove arrows', false)}
//     />
//   </Container>
// )

// export const InputHelp = () => (
//   <Container>
//     <Label value={text('Label', 'Providers')} help={boolean('Help ', true)} helpValue={text('Tooltip Text', 'Help here!')} />
//     <Input
//       name='name'
//       type='text'
//       placeholder={text('Placeholder', 'www.devopness.com')}
//     />
//   </Container>
// )

// storiesOf('Forms/Inputs', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('InputError', () => <InputError />)
//   .add('InputNumber', () => <InputNumber />)
//   .add('InputHelp', () => <InputHelp />)

export {}
