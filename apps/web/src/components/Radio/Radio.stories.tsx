/* eslint-disable react/function-component-definition */
/* eslint-disable import/exports-last */
/* eslint-disable import/group-exports */
/* eslint-disable import/no-default-export */
import React from 'react'
import { useForm } from 'react-hook-form'

import type { Meta, Story } from '@storybook/react'

import { Radio } from './index'

export default {
  title: 'Radio',
  component: Radio.Root,
} as Meta<unknown>

const Template: Story = () => {
  const { control, watch } = useForm({
    defaultValues: { radio: 'yes' },
  })

  return (
    <>
      <Radio.Root
        control={control}
        name="radio"
        rules={{ required: true }}
        label="Some label"
      >
        <Radio.Item
          label="Yes"
          value="yes"
        />
        <Radio.Item
          label="No"
          value="no"
        />
      </Radio.Root>
      <p>{`Selected value: ${watch('radio')}`}</p>
    </>
  )
}

export const Default = Template.bind({})
