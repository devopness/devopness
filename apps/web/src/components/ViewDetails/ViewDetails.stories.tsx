import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import ViewDetails, { DetailsItemTypes } from '.'
import Loading from './Loading'

export default {
  title: 'ViewDetails',
  component: ViewDetails,
  argTypes: {
    loading: { control: 'boolean' },
  },
} as ComponentMeta<typeof ViewDetails>

const data = [
  {
    category: 'Environments',
    items: [
      {
        label: 'Type environment',
        value: 'Testing',
        type: DetailsItemTypes.Text,
      },
      {
        label: 'Name',
        value: 'Devopness - ENV 1',
        type: DetailsItemTypes.Text,
      },
    ],
  },
  {
    category: 'Details',
    items: [
      {
        label: 'Created at',
        value: '2020-01-19 01:15:33',
        type: DetailsItemTypes.Date,
      },
      {
        label: 'Updated at',
        value: '2020-02-19 14:15:33',
        type: DetailsItemTypes.Date,
      },
    ],
  },
]

const Template: ComponentStory<any> = (args) => <ViewDetails {...args} />
const LoadingTemplate: ComponentStory<any> = (args) => {
  return (
    <>
      {args.loading && <Loading />}
      {!args.loading && <ViewDetails data={args.data} />}
    </>
  )
}

export const Default = Template.bind({})
export const LoadingComponent = LoadingTemplate.bind({})

LoadingComponent.args = {
  loading: false,
  data,
}
LoadingComponent.parameters = {
  controls: {
    exclude: [
      'hasSslCertificate',
    ],
  },
}

Default.args = {
  data,
}
