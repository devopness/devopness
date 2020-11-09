import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import { withKnobs, text, button, boolean } from '@storybook/addon-knobs'

import Container from '../Container'
import Steppers, { StepperDataType } from '.'

export default {
  title: 'Forms/Stepper',
  component: Steppers,
  decorators: [withKnobs],
}

export const Default = (): JSX.Element => {
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [steppersData, setSteppers] = useState<StepperDataType[]>([
    { label: 'Step', component: (<></>), fieldsRequired: [] },
    { label: 'Very large label', component: (<></>), fieldsRequired: [] }
  ])

  const useFormMethods = useForm()

  const addStep = (label: string) => {
    if (steppersData.length < 6) {
      const defaultStep: StepperDataType = {
        label,
        component: (<></>),
        fieldsRequired: []
      }

      setSteppers([...steppersData, defaultStep])
    } else {
      alert('This component has a limit of 6 steps')
    }
  }

  const removeStep = () => {
    const newSteppers = steppersData.filter((_, index) => (index < (steppersData.length - 1)))

    setSteppers(newSteppers)
  }

  const onSubmit = (data: any) => {
    setLoadingSubmit(!loadingSubmit)
  }

  const label = text('New Step', 'Very large label')

  button('Remove Step', () => removeStep())
  button('Add Step', () => addStep(label))

  return (
    <Container>
      <Steppers
        steppersData={steppersData}
        onSubmit={onSubmit}
        onCancel={() => {}}

        disabledNext={boolean('Disabled Next', false)}
        disabledConfirm={boolean('Disabled Confirm', false)}
        submitting={loadingSubmit}

        useFormMethods={useFormMethods}
        error={null}
        success={null}
      />
    </Container>
  )
}
