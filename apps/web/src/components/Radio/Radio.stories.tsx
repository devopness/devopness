/* eslint-disable react/function-component-definition */
/* eslint-disable import/exports-last */

/* eslint-disable import/no-default-export */
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'

import { Button } from '@devopness/ui-react'
import type { Meta, Story } from '@storybook/react'

import { Radio } from './index'

export default {
  title: 'Form/Radio',
  component: Radio.Root,
  argTypes: {
    direction: {
      control: {
        type: 'radio',
        options: [
          'row',
          'column',
        ],
      },
    },
    numberLabels: {
      control: {
        type: 'number',
        min: 2,
        max: 10,
      },
    },
    required: {
      control: {
        type: 'boolean',
      },
    },
    error: {
      control: {
        type: 'text',
      },
    },
    disabled: {
      control: {
        type: 'boolean',
      },
    },
  },
} as Meta<unknown>

const Template: Story = ({
  numberLabels,
  required,
  error,
  disabled,
  direction,
}: any) => {
  const fakeData = Array.from(
    {
      length: numberLabels,
    },
    (_, i) => ({
      label: `Option ${i + 1}`,
      value: `option-${i + 1}`,
    })
  )

  const formMethods = useForm({
    defaultValues: {
      radio: '',
    },
  })

  const onSubmit: SubmitHandler<any> = () => {
    alert('Form submitted!')
  }

  useEffect(() => {
    if (error) {
      formMethods.setError('radio', {
        type: 'manual',
        message: error,
      })
    } else {
      formMethods.clearErrors('radio')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    error,
  ])

  return (
    <form onSubmit={formMethods.handleSubmit(onSubmit)}>
      <Radio.Root
        control={formMethods.control}
        name="radio"
        rules={{
          required: required && 'Please select an option',
          // This validate is a workaround to React Hook Form by design behavior
          // see https://github.com/react-hook-form/react-hook-form/issues/3079
          validate: () => {
            const hasError = Boolean(error)
            if (hasError) return error
            return true
          },
        }}
        label="Some label"
        error={formMethods.errors.radio?.message}
        direction={direction}
      >
        {fakeData.map((item) => (
          <Radio.Item
            key={item.value}
            label={item.label}
            value={item.value}
            disabled={disabled}
          />
        ))}
      </Radio.Root>
      <Button
        style={{
          marginTop: '10px',
        }}
      >
        Submit
      </Button>
    </form>
  )
}

export const Default = Template.bind({})
Default.args = {
  numberLabels: 2,
  required: false,
  error: '',
  disabled: false,
  direction: 'row',
}
