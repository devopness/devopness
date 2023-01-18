import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import TimerCounter from './'

export default {
  title: 'TimerCounter',
  component: TimerCounter,
} as ComponentMeta<typeof TimerCounter>

const Template: ComponentStory<typeof TimerCounter> = (args) => (
  <TimerCounter {...args} />
)

export const Default = Template.bind({})

Default.args = {
  timerStartDate: `${new Date()}`,
  startTimer: true,
}

Default.parameters = {
  controls: {
    include: [],
  },
}
