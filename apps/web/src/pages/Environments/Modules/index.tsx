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
  const { openedEnvironment } = useEnvironments()
  const { openedProject } = useProjects()

  const PROJECT_BASE_URL = `/projects/${openedProject.data?.id}/`

  const schema = [
    {
      type: 'machines',
      icon: 'server',
      color: getColor('server'),
      backgroundColor: getColor('lightServer'),
      label: 'Server',
      pathRight: `${PROJECT_BASE_URL}servers/`,
      pathLeft: `${PROJECT_BASE_URL}servers/add/`,
      indicator: openedEnvironment.data?.servers?.length || 0
    },
    {
      type: 'Apps',
      icon: 'devices',
      color: getColor('applications'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: `${PROJECT_BASE_URL}applications/`,
      pathLeft: `${PROJECT_BASE_URL}applications/add/`,
      indicator: openedEnvironment.data?.applications?.length || 0
    },
    {
      type: 'Services',
      icon: 'fillGearFill',
      color: getColor('service'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: `${PROJECT_BASE_URL}services/`,
      pathLeft: `${PROJECT_BASE_URL}services/add/`,
      indicator: openedEnvironment.data?.services?.length || 0
    },
    {
      type: 'Keys',
      icon: 'key',
      color: getColor('sshKey'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: `${PROJECT_BASE_URL}ssh-keys/`,
      pathLeft: `${PROJECT_BASE_URL}ssh-keys/add/`,
      indicator: openedProject.data?.ssh_keys?.length || 0
    },
    {
      type: 'Jobs',
      icon: 'alarmOn',
      color: getColor('cronJob'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: `${PROJECT_BASE_URL}cronjobs/`,
      pathLeft: `${PROJECT_BASE_URL}cronjobs/add/`,
      indicator: openedEnvironment.data?.cron_jobs?.length || 0
    },
    {
      type: 'Daemons',
      icon: 'eye2Line',
      color: getColor('daemon'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: `${PROJECT_BASE_URL}daemons/`,
      pathLeft: `${PROJECT_BASE_URL}daemons/add/`,
      indicator: openedEnvironment.data?.daemons?.length || 0
    },
    {
      type: 'Rules',
      icon: 'security',
      color: getColor('network'),
      backgroundColor: getColor('lightNetwork'),
      label: 'Network Rules',
      pathRight: `${PROJECT_BASE_URL}network/`,
      pathLeft: `${PROJECT_BASE_URL}network/add/`,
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
