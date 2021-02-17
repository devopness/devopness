import React from 'react'
import { navigate } from '@reach/router'

import { useEnvironments } from '../../../redux/environments'
import { useProjects } from '../../../app/redux/projects'

import Card from '../../../components/Card'
import { getColor } from '../../../helpers/theme'
import {
  ComponentContainer,
  GridContainer,
  Section,
} from './styled'

const handleNavigateTo = (modulePath: string) => () => {
  navigate(modulePath)
}

const Modules = () => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()

  const navigationBase = {
    project: '/',
    projectEnvironment: '/'
  }

  if (openedProject.data?.id) {
    navigationBase.project = `/projects/${openedProject.data?.id}/`
    if (openedEnvironment.data?.id) {
      navigationBase.projectEnvironment = `/projects/${openedProject.data?.id}/environments/${openedEnvironment.data?.id}/`
    }
  }

  const schema = [
    {
      type: 'machines',
      icon: 'server',
      color: getColor('server'),
      backgroundColor: getColor('lightServer'),
      label: 'Server',
      pathRight: `${navigationBase.project}servers/`,
      pathLeft: `${navigationBase.project}servers/add/`,
      indicator: openedEnvironment.data?.servers?.length || 0
    },
    {
      type: 'Apps',
      icon: 'devices',
      color: getColor('applications'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: `${navigationBase.project}applications/`,
      pathLeft: `${navigationBase.project}applications/add/`,
      indicator: openedEnvironment.data?.applications?.length || 0
    },
    {
      type: 'Services',
      icon: 'fillGearFill',
      color: getColor('service'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: `${navigationBase.project}services/`,
      pathLeft: `${navigationBase.project}services/add/`,
      indicator: openedEnvironment.data?.services?.length || 0
    },
    {
      type: 'Keys',
      icon: 'key',
      color: getColor('sshKey'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: `${navigationBase.project}ssh-keys/`,
      pathLeft: `${navigationBase.project}ssh-keys/add/`,
      indicator: openedProject.data?.ssh_keys?.length || 0
    },
    {
      type: 'Jobs',
      icon: 'alarmOn',
      color: getColor('cronJob'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: `${navigationBase.project}cronjobs/`,
      pathLeft: `${navigationBase.project}cronjobs/add/`,
      indicator: openedEnvironment.data?.cron_jobs?.length || 0
    },
    {
      type: 'Daemons',
      icon: 'eye2Line',
      color: getColor('daemon'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: `${navigationBase.project}daemons/`,
      pathLeft: `${navigationBase.project}daemons/add/`,
      indicator: openedEnvironment.data?.daemons?.length || 0
    },
    {
      type: 'Rules',
      icon: 'security',
      color: getColor('network'),
      backgroundColor: getColor('lightNetwork'),
      label: 'Network Rules',
      pathRight: `${navigationBase.projectEnvironment}network/`,
      pathLeft: `${navigationBase.projectEnvironment}network/add/`,
      indicator: openedEnvironment.data?.network_rules?.length || 0
    },
  ]

  return (
    <ComponentContainer>
      <Section>
        <GridContainer>
          {
            schema.map((cardData) => (
              <Card
                key={cardData.label}
                title={cardData.label}
                headerBackgroundColor={cardData.backgroundColor}
                avatarWrapperBackgroundColor={cardData.color}
                showIndicator
                showViewButton
                showActionButton
                indicator={cardData.indicator}
                onClickView={handleNavigateTo(cardData.pathRight)}
                onClickAction={handleNavigateTo(cardData.pathLeft)}
                icon={cardData.icon}
                actionButton='add'
                hideSubtitle
              />
            ))
          }
        </GridContainer>
      </Section>
    </ComponentContainer>
  )
}
export default Modules
