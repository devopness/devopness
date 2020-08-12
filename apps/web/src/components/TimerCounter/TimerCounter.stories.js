import React from 'react'
import { withKnobs } from '@storybook/addon-knobs'

import TimerCounter from '.'

export default {
  title: 'TimerCounter',
  component: TimerCounter,
  decorators: [withKnobs],
}

export const Default = () => {
  return (<>
    <TimerCounter
      timerStartDate={`${new Date()}`}
      startTimer
    />
  </>)
}
