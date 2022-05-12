// import React from 'react'
// import { storiesOf } from '@storybook/react'
// import {
//   text,
//   withKnobs,
//   boolean,
//   select
// } from '@storybook/addon-knobs'
// import { useForm } from 'react-hook-form'
// import Container from '../../Forms/Container'
// import DynamicForm from './'
// import Label from '../Label'

// const InputNumber = () => {
//   const formProps = useForm()
//   const fieldType = select('Type', ['text', 'number', 'boolean'], 'text')
//   const errorState = boolean('Error State', false)
//   const requiredError = errorState && boolean('Required error', false)
//   const label = text('label', 'Input label')
//   const errorValue = errorState
//     ? {
//       type: requiredError && 'required',
//       message: text('Error message', '*Please fill this field')
//     }
//     : null
//   return (
//     <Container>
//       <Label value={label} />
//       <DynamicForm
//         form={formProps}
//         error={errorValue}
//         name="access_key"
//         validation={{
//           required: false,
//           type: fieldType,
//           min: 0,
//           max: 20,
//         }}
//         defaultValue={null}
//       />
//     </Container>
//   )
// }

// storiesOf('Forms/DynamicField', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <InputNumber />)

export {}
