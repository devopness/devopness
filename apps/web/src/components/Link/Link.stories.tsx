import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import LinkComponent from '.'

export default {
  title: 'Button',
  component: LinkComponent,

  argTypes: {
    color: {
      options: ['primary', 'secondary'],
      control: { type: 'radio' },
    },
    fontSize: {
      options: ['13px', '14px'],
      control: { type: 'radio' },
    },
    fontWeight: {
      options: ['normal', 'bold'],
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
} as ComponentMeta<typeof LinkComponent>

const Template: ComponentStory<typeof LinkComponent> = (args) => (
  <LinkComponent {...args} />
)

export const Link = Template.bind({})

Link.args = {
  href: 'http://www.devopness.com',
  children: 'Link',
  color: 'primary',
  fontSize: '13px',
  fontWeight: 'normal',
  style: {},
}
