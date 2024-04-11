import type React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { ViewDetails } from './'

const Default: StoryObj<React.ComponentPropsWithoutRef<typeof ViewDetails>> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Resource/Details',
  component: ViewDetails,
  args: {
    data: [
      {
        label: 'Network',
        items: [
          {
            label: 'name',
            value: 'network-with-subnet',
            hidden: true,
          },
          {
            label: 'domain',
            value: 'teste.sucesso',
            url: 'teste.sucesso',
          },
          {
            label: 'cloud provider',
            icon: 'digitalocean',
            value: 'DigitalOcean',
          },
          {
            label: 'region',
            value: 'nyc1',
          },
          {
            label: 'CIDR block',
            value: '12.312.3.1/28',
          },
        ],
      },
      {
        items: [
          {
            label: 'created at',
            value: 'January 15, 2024, 12:53:12', //'2023-09-27T01:53:20.000000Z',
          },
          {
            label: 'updated at',
            value: 'January 15, 2024, 12:53:12', //'2023-09-27T01:53:20.000000Z',
          },
          {
            label: 'created by',
            value: 'username',
          },
        ],
      },
    ],
  },
  parameters: {
    controls: {
      sort: 'requiredFirst',
    },
  },
} as Meta<typeof ViewDetails>
