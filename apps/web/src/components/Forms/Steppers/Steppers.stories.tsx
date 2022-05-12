// import React, { Fragment, useState } from 'react'
// import { useForm } from 'react-hook-form'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, text, button, boolean } from '@storybook/addon-knobs'

// import Container from '../Container'
// import Steppers, { StepperDataProps } from '.'

// export const Default = (): JSX.Element => {
//   const [loadingSubmit, setLoadingSubmit] = useState(false)
//   const [steppersData, setSteppers] = useState<StepperDataProps<any>[]>([
//     { label: 'Step', component: <Fragment />, validateFields: [] },
//     { label: 'Very large label', component: <Fragment />, validateFields: [] },
//   ])

//   const useFormMethods = useForm()

//   const addStep = (label: string) => {
//     if (steppersData.length < 6) {
//       const defaultStep: StepperDataProps<any> = {
//         label,
//         component: <></>,
//         validateFields: [],
//       }

//       setSteppers([...steppersData, defaultStep])
//     } else {
//       alert('This component has a limit of 6 steps')
//     }
//   }

//   const removeStep = () => {
//     const newSteppers = steppersData.filter(
//       (_, index) => index < steppersData.length - 1
//     )

//     setSteppers(newSteppers)
//   }

//   const onSubmit = () => {
//     setLoadingSubmit(!loadingSubmit)
//   }

//   const label = text('New Step', 'Very large label')

//   button('Remove Step', () => removeStep())
//   button('Add Step', () => addStep(label))

//   return (
//     <Container>
//       <Steppers
//         steppersData={steppersData}
//         onSubmit={onSubmit}
//         disabledNext={boolean('Disabled Next', false)}
//         disabledConfirm={boolean('Disabled Confirm', false)}
//         submitting={loadingSubmit}
//         useFormMethods={useFormMethods}
//       />
//     </Container>
//   )
// }

// storiesOf('Components/Forms/Stepper', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)

export {}
