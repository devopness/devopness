import React from 'react'

import { Story } from '@storybook/react'

import Container, { ContainerProps } from '.'
import theme, { getColor } from '../../../helpers/theme'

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
  backgroundColor: string
  height: string
}

const Template: Story<TemplateArgs> = (args) => {
  return (
    <Container
      {...args}
      styles={{
        bgWrapperContent: getColor(args.backgroundColor),
        height: args.height,
      }}
    />
  )
}

export const Default = Template.bind({})

Default.args = {
  noTopMargin: false,
  backgroundColor: 'server',
  height: '200',
}
