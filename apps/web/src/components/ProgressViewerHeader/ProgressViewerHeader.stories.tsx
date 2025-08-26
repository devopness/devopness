import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import type { Meta, StoryObj } from '@storybook/react'
import moment from 'moment'

import ProgressViewerHeader from '.'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralOptions,
  resourceTypePluralToHumanReadablePlural,
} from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { getModuleIcon } from 'src/utils/ProgressViewerUtils/ProgressViewerHeader'

type Story = StoryObj<
  React.ComponentPropsWithoutRef<typeof ProgressViewerHeader> & {
    resourceTypePlural: ResourceTypePlural
  }
>

const Default: Story = {
  args: {
    actionTypeHumanReadable: 'Add',
    registeredModuleName: 'Devopness',
    environmentName: 'Production',
    status: SdkModels.ActionStatus.InProgress,
    statusHumanReadable: 'In progress',
    showModuleSubDescription: true,
    moduleSubDescription: [
      {
        content: 'Branch: fea/DFE-103_UI_Component_View_devopness',
      },
    ],
    registeredModuleNameLink: 'sssss',
    startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
    triggeredBy: 'triggeredBy',
    successCounter: 1,
    failedCounter: 1,
    isLoading: false,
    resourceTypePlural: 'servers',
  },
  render: ({ resourceTypePlural, ...props }) => (
    <ProgressViewerHeader
      {...props}
      moduleName={resourceTypePluralToHumanReadablePlural[resourceTypePlural]}
      moduleIcon={getModuleIcon(
        formatResourceTypePluralToSingular(resourceTypePlural)
      )}
    />
  ),
}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'ProgressViewer',
  component: ProgressViewerHeader,
  argTypes: {
    resourceTypePlural: {
      control: 'select',
      options: resourceTypePluralOptions,
    },
    status: {
      control: 'select',
      options: Object.values(SdkModels.ActionStatus),
    },
  },
} as Meta<typeof ProgressViewerHeader>
