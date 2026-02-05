import React, { Fragment, useState } from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'
import { getColor } from 'src/helpers/theme'

import Steppers from '.'
import Container from '../Container'

export default {
  title: 'Form/Stepper',
  component: Steppers,
  argTypes: {
    disabledNext: {
      contro: 'boolean',
    },
    disabledConfirm: {
      contro: 'boolean',
    },
    submitting: {
      contro: 'boolean',
    },
  },
} as ComponentMeta<typeof Steppers>

const Template: ComponentStory<typeof Steppers> = ({
  forwardButton,
  ...args
}) => {
  const [
    currentStep,
    setCurrentStep,
  ] = useState<number>(0)
  const useFormMethods = useForm()

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const isLastStep = currentStep === args.steppersData.length - 1

  return (
    <Container>
      <Steppers
        {...args}
        forwardButton={isLastStep ? forwardButton : undefined}
        useFormMethods={useFormMethods}
        updateCurrentStep={updateStep}
      />
    </Container>
  )
}

export const Default = Template.bind({})

Default.args = {
  steppersData: [
    {
      label: 'Step',
      component: <Fragment />,
      validateFields: [],
    },
    {
      label: 'Very large label',
      component: <Fragment />,
      validateFields: [],
    },
  ],
  onSubmit: () => {},
  disabledNext: false,
  disabledConfirm: false,
  submitting: false,

  error: {
    message: 'error message',
    errors: {
      validate: [
        'not possible',
      ],
    },
  },
}
export const CustomConfirmationButton = Template.bind({})

CustomConfirmationButton.args = {
  steppersData: [
    {
      label: 'Step',
      component: <Fragment />,
      validateFields: [],
    },
    {
      label: 'Very large label',
      component: <Fragment />,
      validateFields: [],
    },
  ],
  onSubmit: () => {},
  disabledNext: false,
  disabledConfirm: false,
  submitting: false,
  forwardButton: {
    backgroundColor: getColor('red.500'),
    value: 'remove',
    borderColor: getColor('transparent'),
  },
  error: {
    message: 'it is a error message',
    errors: {
      validate: [
        'not possible',
      ],
    },
  },
}
