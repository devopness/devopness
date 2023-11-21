import React from 'react'

import type { Story } from '@storybook/react'

import type { ContainerProps } from '.'
import Container from '.'
import theme, { getColor } from 'src/helpers/theme'
import type { Color } from 'src/helpers/theme'

const availableColors = Object.keys(theme.colors)

export default {
  title: 'Form/Container',
  component: Container,
  argTypes: {
    backgroundColor: {
      options: availableColors,
      control: {
        type: 'select',
      },
    },
    height: 'text',
  },
}

interface TemplateArgs extends ContainerProps {
  backgroundColor: Extract<Color, `tailwind.${string}`>
  height: string
}

const Template: Story<TemplateArgs> = (args) => (
  <Container
    {...args}
    styles={{
      bgWrapperContent: getColor(args.backgroundColor),
      height: args.height,
    }}
  />
)

export const Default = Template.bind({})

Default.args = {
  noTopMargin: false,
  backgroundColor: 'tailwind.blue.500',
  height: '200',
}
