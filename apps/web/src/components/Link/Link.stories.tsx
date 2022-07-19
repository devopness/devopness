import React from 'react'
import Link from '.'
import { ComponentMeta, ComponentStory } from '@storybook/react'

export default {
  title: 'Link',
  component: Link,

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
      }
    },
    to: {
      table: {
        disable: true,
      }
    },
    className: {
      table: {
        disable: true,
      }
    },
    tabIndex: {
      table: {
        disable: true,
      }
    },
    target: {
      table: {
        disable: true,
      }
    },
  },
} as ComponentMeta<typeof Link>

const Template: ComponentStory<typeof Link> = (args) => <Link {...args} />

export const Default = Template.bind({})

Default.args = {
  href: 'http://www.devopness.com',
  children: 'Link',
  color: 'primary',
  fontSize: '13px',
  fontWeight: 'normal',
  style: {

  },
}
