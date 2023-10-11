import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import type { Meta } from '@storybook/react'
import moment from 'moment'

import ProgressViewerHeader from '.'
import type {
  resourceTypeHumanReadable,
  ResourceTypePlural,
  ResourceType,
} from 'src/constants/resourceTypes'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

interface ModuleIcon {
  iconName: Icon
  name: (typeof resourceTypeHumanReadable)[ResourceTypePlural]
  bgColorIcon: ReturnType<typeof getColor>
}

const MODULE_ICON: Record<ResourceType, ModuleIcon> = {
  server: {
    iconName: 'server',
    name: 'Server',
    bgColorIcon: getColor('server'),
  },
  'ssl-certificate': {
    iconName: 'devices',
    name: 'SSL Certificate',
    bgColorIcon: getColor('applications'),
  },
  cronjob: {
    iconName: 'alarmOn',
    name: 'Cron Job',
    bgColorIcon: getColor('cronJob'),
  },
  'ssh-key': {
    iconName: 'key',
    name: 'SSH Key',
    bgColorIcon: getColor('sshKey'),
  },
  'network-rule': {
    iconName: 'security',
    name: 'Network Rule',
    bgColorIcon: getColor('networkRule'),
  },
  service: {
    iconName: 'fillGearFill',
    name: 'Service',
    bgColorIcon: getColor('service'),
  },
  application: {
    iconName: 'devices',
    name: 'Application',
    bgColorIcon: getColor('applications'),
  },
  daemon: {
    iconName: 'eye2Line',
    name: 'Daemon',
    bgColorIcon: getColor('daemon'),
  },
  network: {
    iconName: 'network',
    name: 'Network',
    bgColorIcon: getColor('network'),
  },
  subnet: {
    iconName: 'subnet',
    name: 'Subnet',
    bgColorIcon: getColor('subnet'),
  },
}

type ProgressViewerHeaderProps = { icon: ResourceType } & Omit<
  Parameters<typeof ProgressViewerHeader>[0],
  'moduleName' | 'moduleIcon'
>

function Default({ icon, ...args }: ProgressViewerHeaderProps) {
  return (
    <ProgressViewerHeader
      {...args}
      moduleName={MODULE_ICON[icon].name}
      moduleIcon={{
        iconName: MODULE_ICON[icon].iconName,
        bgColorIcon: MODULE_ICON[icon].bgColorIcon,
      }}
    />
  )
}

Default.args = {
  actionTypeHumanReadable: 'Add',
  registeredModuleName: 'Devopness',
  environmentName: 'Production',
  status: SdkModels.ActionStatus.InProgress,
  statusHumanReadable: 'In progress',
  showModuleSubDescription: true,
  moduleSubDescription: 'Branch: fea/DFE-103_UI_Component_View_devopness',
  registeredModuleNameLink: 'sssss',
  startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
  triggeredBy: 'triggeredBy',
  successCounter: 1,
  failedCounter: 1,
  isLoading: false,
  icon: 'server',
} as ProgressViewerHeaderProps

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'ProgressViewer',
  component: ProgressViewerHeader,
  argTypes: {
    icon: {
      control: 'select',
      options: Object.keys(MODULE_ICON),
    },
    status: {
      control: 'select',
      options: Object.values(SdkModels.ActionStatus),
    },
  },
} as Meta
