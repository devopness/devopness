import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import Pagination from './'

export default {
  title: 'Pagination',
  component: Pagination,
  argTypes: {
    firstPaginateAction: { action: 'First page click' },
    previousPaginateAction: { action: 'Previous page click' },
    nextPaginateAction: { action: 'Next page click' },
    lastPaginateAction: { action: 'Last page click' },
    disableAllActions: { control: 'boolean' },
    disablePreviousActions: { control: 'boolean' },
    disableNextActions: { control: 'boolean' },
    hideFirstAndLastButton: { control: 'boolean' },
  },
}

const Template: ComponentStory<typeof Pagination> = (args) => {
  return <Pagination {...args} />
}

export const Default = Template.bind({})

Default.args = {
  disableAllActions: false,
  disablePreviousActions: false,
  disableNextActions: false,
  hideFirstAndLastButton: false,
}

Default.parameters = {
  controls: {
    exclude: [
      'firstPaginateAction',
      'previousPaginateAction',
      'nextPaginateAction',
      'lastPaginateAction',
    ],
  },
}
