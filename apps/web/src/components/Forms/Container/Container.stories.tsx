import React from 'react'
import type { Story } from '@storybook/react-vite'
import { getColor } from 'src/helpers/theme'
import type { Color } from 'src/helpers/theme'

import type { ContainerProps } from '.'
import Container from '.'

export default {
  title: 'Form/Container',
  component: Container,
  argTypes: {
    height: 'text',
  },
}

interface TemplateArgs extends ContainerProps {
  backgroundColor: Color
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
  backgroundColor: 'blue.500',
  height: '200',
}
