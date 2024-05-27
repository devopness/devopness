import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import Link from '.'

export default {
  title: 'Link',
  component: Link,

  argTypes: {
    fontSize: {
      options: [
        '13px',
        '14px',
      ],
      control: { type: 'radio' },
    },
    fontWeight: {
      options: [
        'normal',
        'bold',
      ],
      control: { type: 'radio' },
    },
    rel: {
      table: {
        disable: true,
      },
    },
    to: {
      table: {
        disable: true,
      },
    },
    className: {
      table: {
        disable: true,
      },
    },
    tabIndex: {
      table: {
        disable: true,
      },
    },
    target: {
      table: {
        disable: true,
      },
    },
  },
} as ComponentMeta<typeof Link>

const Template: ComponentStory<typeof Link> = (args) => <Link {...args} />

export const Default = Template.bind({})

Default.args = {
  to: 'http://www.devopness.com',
  isExternalUrl: true,
  children: 'Link',
  color: 'tailwind.gray.600',
  fontSize: '13px',
  fontWeight: 'normal',
  style: {},
}
