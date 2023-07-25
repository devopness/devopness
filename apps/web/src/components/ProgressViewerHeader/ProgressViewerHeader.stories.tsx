import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import type { ComponentStory } from '@storybook/react'
import moment from 'moment'

import ProgressViewerHeader from '.'
import { getColor } from '../../helpers/theme'

interface IconOption {
  iconName: string
  name: string
  bgColorIcon: string
}

interface ModuleIconOptions {
  [key: string]: IconOption
}

const moduleIconOptions: ModuleIconOptions = {
  Server: {
    iconName: 'server',
    name: 'Server',
    bgColorIcon: `${getColor('server')}`,
  },
  SSLCertificate: {
    iconName: 'devices',
    name: 'SSL Certificate',
    bgColorIcon: `${getColor('applications')}`,
  },
  Cronjobs: {
    iconName: 'alarmOn',
    name: 'Cron job',
    bgColorIcon: `${getColor('cronJob')}`,
  },
  'SSH Keys': {
    iconName: 'key',
    name: 'SSH Key',
    bgColorIcon: `${getColor('sshKey')}`,
  },
  Network: {
    iconName: 'security',
    name: 'Network rule',
    bgColorIcon: `${getColor('networkRule')}`,
  },
  Services: {
    iconName: 'fillGearFill',
    name: 'Service',
    bgColorIcon: `${getColor('service')}`,
  },
  Applications: {
    iconName: 'devices',
    name: 'Application',
    bgColorIcon: `${getColor('applications')}`,
  },
  Daemons: {
    iconName: 'eye2Line',
    name: 'Daemon',
    bgColorIcon: `${getColor('daemon')}`,
  },
}

export default {
  title: 'ProgressViewer',
  component: ProgressViewerHeader,
  argTypes: {
    icon: {
      options: [
        ...Object.keys(moduleIconOptions),
      ],
      control: {
        type: 'select',
      },
    },
  },
}

const Template: ComponentStory<any> = (args) => {
  return (
    <ProgressViewerHeader
      {...args}
      moduleName={moduleIconOptions[args.icon].name}
      moduleIcon={{
        iconName: moduleIconOptions[args.icon].iconName,
        bgColorIcon: moduleIconOptions[args.icon].bgColorIcon,
      }}
    />
  )
}
export const Default = Template.bind({})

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
  icon: 'Server',
}
