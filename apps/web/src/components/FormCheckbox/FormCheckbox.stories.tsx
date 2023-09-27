import React from 'react'

import { Meta, Story } from '@storybook/react'

import { FormCheckbox, FormCheckboxProps } from '.'

const contentDetail = `
[
  {
    text: string,
    link?: string,
  }
]
`

export default {
  title: 'FormCheckbox',
  component: FormCheckbox,
  argTypes: {
    content: {
      table: {
        type: {
          summary: 'ContentProps[]',
          detail: contentDetail,
        },
      },
      control: {
        type: 'object',
      },
    },
    error: {
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '410px', height: '47px' }}>
        <Story />
      </div>
    ),
  ],
} as Meta<FormCheckboxProps>

const Template: Story<FormCheckboxProps> = ({ content, error }) => {
  return (
    <FormCheckbox
      content={content}
      error={error}
    />
  )
}

export const Default = Template.bind({})

Default.args = {
  content: [
    {
      text: 'I agree to the ',
    },
    {
      text: 'Terms of Service',
      link: 'https://devopness.com/terms-of-service',
      isExternalUrl: true,
    },
    {
      text: ' and ',
    },
    {
      text: 'Privacy Policy',
      link: 'https://devopness.com/privacy-policy',
      isExternalUrl: true,
    },
  ],
  error: '',
}
