import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'

import TimerCounter from './'

export default {
  title: 'TimerCounter',
  component: TimerCounter,
  argTypes: {
    timerStartDate: {
      control: 'object',
    },
    timerFinalDate: {
      control: 'object',
    },
    startTimer: {
      control: 'boolean',
    },
    stopTimer: {
      control: 'boolean',
    },
    resetTimer: {
      control: 'boolean',
    },
  },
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

export const WithControls = Template.bind({})

const finalDate = new Date()

WithControls.args = {
  timerStartDate: `${finalDate}`,
  timerFinalDate: `${finalDate}`,
  startTimer: false,
  resetTimer: false,
  stopTimer: true,
}
