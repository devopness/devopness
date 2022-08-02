// import React from 'react'
// import { SdkModels } from '@devopness/sdk-js'
// import moment from 'moment'
// import { storiesOf } from '@storybook/react'
// import { boolean, select, text, withKnobs, date, number } from '@storybook/addon-knobs'

// import { getColor } from '../../helpers/theme'
// import ProgressViewerHeader from '.'

// interface IconOption {
//   iconName: string;
//   name: string;
//   bgColorIcon: string;
// }

// interface ModuleIconOptions {
//   [key: string]: IconOption;
// }

// const moduleIconOptions: ModuleIconOptions = {
//   Server: { iconName: 'server', name: 'Server', bgColorIcon: `${getColor('server')}` },
//   SSLCertificate: { iconName: 'devices', name: 'SSL Certificate', bgColorIcon: `${getColor('applications')}` },
//   Cronjobs: { iconName: 'alarmOn', name: 'Cron job', bgColorIcon: `${getColor('cronJob')}` },
//   'SSH Keys': { iconName: 'key', name: 'SSH Key', bgColorIcon: `${getColor('sshKey')}` },
//   Network: { iconName: 'security', name: 'Network rule', bgColorIcon: `${getColor('networkRule')}` },
//   Services: { iconName: 'fillGearFill', name: 'Service', bgColorIcon: `${getColor('service')}` },
//   Applications: { iconName: 'devices', name: 'Application', bgColorIcon: `${getColor('applications')}` },
//   Daemons: { iconName: 'eye2Line', name: 'Daemon', bgColorIcon: `${getColor('daemon')}` }
// }

// const statusOption = {
//   Pending: SdkModels.ActionStatus.Pending,
//   Failed: SdkModels.ActionStatus.Failed,
//   'In Progress': SdkModels.ActionStatus.InProgress,
//   Complete: SdkModels.ActionStatus.Completed
// }

// export const Default = () => {
//   const icons = select('Module', Object.keys(moduleIconOptions), 'Applications')
//   const actionName = text('Action Type', 'Deploy')
//   const registeredModuleName = text('Module Name', 'Devopness')
//   const registeredModuleNameLink = text('Module Name URL Link', 'https://www.devopness.com')
//   const titleLink = boolean('Title Link', true)
//   const status = select('Status', statusOption, SdkModels.ActionStatus.InProgress)
//   const environment = text('Environment Name', 'Production')
//   const triggeredBy = text('Triggered By', 'alexandre@devopness.com')
//   const branch = text('Branch', 'Branch: fea/DFE-103_UI_Component_View_devopness')
//   const showModuleSubDescription = boolean('Show Auxiliar info', true)
//   const dates = date('Started At')
//   const success = number('Success', 2)
//   const failed = number('Failed', 0)
//   const isLoading = boolean('Is loading', false)

//   return (
//     <ProgressViewerHeader
//       actionName={actionName}
//       moduleName={moduleIconOptions[icons].name}
//       moduleIcon={{
//         iconName: moduleIconOptions[icons].iconName,
//         bgColorIcon: moduleIconOptions[icons].bgColorIcon,
//       }}
//       registeredModuleName={registeredModuleName}
//       environmentName={environment}
//       status={status}
//       showModuleSubDescription={showModuleSubDescription}
//       moduleSubDescription={branch}
//       registeredModuleNameLink={titleLink ? registeredModuleNameLink : ''}
//       startedAt={moment(dates).format('MMMM DD, YYYY, HH:mm:ss')}
//       triggeredBy={triggeredBy}
//       successCounter={success}
//       failedCounter={failed}
//       isLoading={isLoading}
//     />
//   )
// }

// storiesOf('Progress Viewer Header', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)

export { }
