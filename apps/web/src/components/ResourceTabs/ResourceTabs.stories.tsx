import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { ResourceTabs } from './'

const Default: StoryObj<Parameters<typeof ResourceTabs>[0]> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Resource/Tabs',
  component: ResourceTabs,
  args: {
    data: [
      {
        label: 'Details',
        component: (
          <>
            <ul>
              <li>
                <code>component</code> can be any ReactNode
              </li>
              <li>
                When <code>data</code> array only has one tab available, Tabs
                selector is hidden
              </li>
              <li>Try changing tabs or deleting a item from data array</li>
            </ul>
          </>
        ),
      },
      {
        label: 'Variables',
        component: 'string example',
      },
    ],
    currentTabIndex: 0,
    onTabClick: ({ index, label }) => {
      alert(`tab ${index}: ${label} clicked`)
    },
  },
} as Meta<React.ComponentPropsWithoutRef<typeof ResourceTabs>>
