import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import type { Meta } from '@storybook/react'
import moment from 'moment'

import ProgressViewerHeader from '.'
import {
  resourceTypePluralToHumanReadable,
  resourceTypeToIcon,
  resourceTypeToColor,
} from 'src/constants/resourceTypes'
import type {
  ResourceTypePlural,
  ResourceType,
} from 'src/constants/resourceTypes'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

interface ModuleIcon {
  iconName: Icon
  name: (typeof resourceTypePluralToHumanReadable)[ResourceTypePlural]
  bgColorIcon: ReturnType<typeof getColor>
}

const MODULE_ICON: Record<ResourceType, ModuleIcon> = {
  server: {
    iconName: 'server',
    name: 'Server',
    bgColorIcon: getColor('tailwind.blue.500'),
  },
  'ssl-certificate': {
    iconName: 'devices',
    name: 'SSL Certificate',
    bgColorIcon: getColor('tailwind.purple.500'),
  },
  cronjob: {
    iconName: 'alarmOn',
    name: 'Cron Job',
    bgColorIcon: getColor('tailwind.yellow.700'),
  },
  'ssh-key': {
    iconName: 'key',
    name: 'SSH Key',
    bgColorIcon: getColor('tailwind.red.400'),
  },
  'network-rule': {
    iconName: 'security',
    name: 'Network Rule',
    bgColorIcon: getColor('tailwind.orange.500'),
  },
  service: {
    iconName: 'fillGearFill',
    name: 'Service',
    bgColorIcon: getColor('tailwind.brown.400'),
  },
  application: {
    iconName: 'devices',
    name: 'Application',
    bgColorIcon: getColor('tailwind.purple.500'),
  },
  daemon: {
    iconName: 'eye2Line',
    name: 'Daemon',
    bgColorIcon: getColor('tailwind.cyan.950'),
  },
  network: {
    iconName: 'network',
    name: 'Network',
    bgColorIcon: getColor('tailwind.cyan.350'),
  },
  subnet: {
    iconName: 'subnet',
    name: 'Subnet',
    bgColorIcon: getColor('tailwind.cyan.350'),
  },
  'virtual-host': {
    iconName: resourceTypeToIcon['virtual-host'],
    name: resourceTypePluralToHumanReadable['virtual-hosts'],
    bgColorIcon: getColor(resourceTypeToColor['virtual-host']),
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
  moduleSubDescription: [
    { content: 'Branch: fea/DFE-103_UI_Component_View_devopness' },
  ],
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
