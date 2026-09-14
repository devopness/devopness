import React from 'react'
import { SdkModels } from '@devopness/sdk-js'
import type { Meta, StoryObj } from '@storybook/react-vite'
import moment from 'moment'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralOptions,
  resourceTypePluralToHumanReadablePlural,
} from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { getModuleIcon } from 'src/utils/ProgressViewerUtils/ProgressViewerHeader'

import ProgressViewerHeader from '.'

type Story = StoryObj<
  React.ComponentPropsWithoutRef<typeof ProgressViewerHeader> & {
    resourceTypePlural: ResourceTypePlural
  }
>

const OrganizationActionContext: Story = {
  args: {
    actionTypeHumanReadable: 'Add',
    registeredModuleName: 'devopness',
    actionContext: 'organization',
    status: SdkModels.ActionStatus.InProgress,
    statusHumanReadable: 'In Progress',
    showModuleSubDescription: true,
    moduleSubDescription: [
      {
        content: 'Credential: Get Status',
      },
    ],
    startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
    triggeredBy: 'devopness',
    successCounter: 1,
    failedCounter: 1,
    isLoading: false,
    resourceTypePlural: 'credentials',
    statusReasonHumanReadable: 'Action is running.',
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

const EnvironmentActionContext: Story = {
  args: {
    actionTypeHumanReadable: 'Add',
    registeredModuleName: 'Devopness',
    actionContext: 'environment',
    status: SdkModels.ActionStatus.Completed,
    statusHumanReadable: 'Completed',
    showModuleSubDescription: true,
    moduleSubDescription: [
      {
        content: 'Branch: fea/DFE-103_UI_Component_View_devopness',
      },
    ],
    registeredModuleNameLink: 'sssss',
    startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
    triggeredBy: 'devopness',
    successCounter: 1,
    failedCounter: 1,
    isLoading: false,
    resourceTypePlural: 'deploy',
    statusReasonHumanReadable: 'Succesfully deployed the application.',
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

const ProjectActionContext: Story = {
  args: {
    actionTypeHumanReadable: 'Add',
    registeredModuleName: 'Devopness',
    actionContext: 'project',
    status: SdkModels.ActionStatus.Queued,
    statusHumanReadable: 'Queued',
    showModuleSubDescription: true,
    moduleSubDescription: [
      {
        content: 'Branch: fea/DFE-103_UI_Component_View_devopness',
      },
    ],
    registeredModuleNameLink: 'sssss',
    startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
    triggeredBy: 'devopness',
    successCounter: 1,
    failedCounter: 1,
    isLoading: false,
    resourceTypePlural: 'servers',
    statusReasonHumanReadable: 'Action is queued.',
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

export {
  OrganizationActionContext,
  EnvironmentActionContext,
  ProjectActionContext,
}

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
    actionContext: {
      control: 'select',
      options: ['organization', 'project', 'environment'],
    },
  },
} as Meta<typeof ProgressViewerHeader>
