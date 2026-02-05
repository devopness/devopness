import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'

import Text from '.'
import Container from '../Container'

export default {
  title: 'Form/Text',
  component: Text,
  argTypes: {},
} as ComponentMeta<typeof Text>

const Template: ComponentStory<typeof Text> = (args) => (
  <Container>
    <Text {...args} />
  </Container>
)
export const Default = Template.bind({})

Default.args = {
  title: 'Paragraph main Text',
  subTitle: `Lorem Ipsum has been the industrys standard dummy text ever since the 1500s,
  when an unknown printer took a galley of type and scrambled it to make a type
  specimen book. It has survived not only five centuries, but also the leap into
  electronic typesetting, remaining essentially unchanged.`,
}
