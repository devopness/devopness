import { boolean, select, text, withKnobs, date, number } from '@storybook/addon-knobs'
import React from 'react'
import moment from 'moment'

import { getColor } from '../../app/helpers/theme'
import iconLoader from '../../helpers/iconLoader'
import ProgressViewerHeader from '.'

export default {
  title: 'Progress Viewer',
  component: ProgressViewerHeader,
  decorators: [withKnobs],
}

interface Map {
  [key: string]: any;
}

const options: Map = {
  Server: { icon: iconLoader('server'), name: 'Server', color: getColor('server') },
  SSLCertificate: { icon: iconLoader('devices'), name: 'SSL Certificate', color: getColor('applications') },
  Cronjobs: { icon: iconLoader('alarmOn'), name: 'Cron job', color: getColor('cronJob') },
  'SSH Keys': { icon: iconLoader('key'), name: 'SSH Key', color: getColor('sshKey') },
  Network: { icon: iconLoader('security'), name: 'Network rule', color: getColor('network') },
  Services: { icon: iconLoader('fillGearFill'), name: 'Service', color: getColor('service') },
  Applications: { icon: iconLoader('devices'), name: 'Application', color: getColor('applications') },
  Daemons: { icon: iconLoader('eye2Line'), name: 'Daemon', color: getColor('daemon') }
}

const statusOption = {
  Failed: 'failed',
  'In Progress': 'in-progress',
  Complete: 'completed'
}

export const Header = () => {
  const icons = select('Module', Object.keys(options), 'Applications')
  const actionType = text('Action Type', 'Deploy')
  const moduleName = text('Module Name', 'Devopness')
  const titleUrl = text('Module Name URL Link', 'https://www.devopness.com')
  const titleLink = boolean('Title Link', true)
  const status = select('Status', statusOption, 'in-progress')
  const environment = text('Environment Name', 'Production')
  const triggeredBy = text('Triggered By', 'alexandre@devopness.com')
  const branch = text('Branch', 'Branch: fea/DFE-103_UI_Component_View_devopness')
  const showModuleSubDescription = boolean('Show Auxiliar info', true)
  const dates = date('Started At')
  const success = number('Success', 2)
  const failed = number('Failed', 0)
  const isLoading = boolean('Is loading', false)

  return (
    <ProgressViewerHeader
      actionType={actionType}
      startedAt={`Started at: ${moment(dates).format('MMMM DD, YYYY, HH:mm:ss')}`}
      triggeredBy={triggeredBy}
      status={status}
      module={{ icon: options[icons].icon, name: options[icons].name, color: options[icons].color }}
      environmentName={environment}
      showModuleSubDescription={showModuleSubDescription}
      branch={branch}
      successCounter={success}
      failedCounter={failed}
      isLoading={isLoading}
      moduleTitle={moduleName}
      titleIsLink={titleLink}
      titleLinkUrl={titleUrl}
    />
  )
}
