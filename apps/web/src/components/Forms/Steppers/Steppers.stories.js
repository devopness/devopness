import React, { useState } from 'react'

import { withKnobs, text, button } from '@storybook/addon-knobs'

import { Container, WrapperContent } from './styled'
import Steppers from '.'

export default {
  title: 'Forms/Stepper',
  component: Steppers,
  decorators: [withKnobs],
}

export const Default = () => {
  const [steppersData, setSteppers] = useState([
    { label: 'Step', component: (<></>) },
    { label: 'Very large label', component: (<></>) }
  ])

  const addStep = (label) => {
    if (steppersData.length < 6) {
      const defaultStep = {
        label,
        component: (<></>)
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

  const onSubmit = (data) => {
    alert('Confirmed!!!')
  }

  const label = text('New Step', 'Very large label')

  button('Remove Step', () => removeStep())
  button('Add Step', () => addStep(label))

  return (
    <Container>
      <WrapperContent>
        <Steppers
          steppersData={steppersData}
          onSubmit={onSubmit}
        />
      </WrapperContent>
    </Container>
  )
}
