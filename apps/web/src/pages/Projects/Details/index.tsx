import React from 'react'
import { navigate } from '@reach/router'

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

const ProjectSummary = () => {
  const { openedProject } = useProjects()

  const schema = [
    {
      type: 'machines',
      icon: 'server',
      color: getColor('server'),
      label: 'Server',
      pathRight: `servers/`,
      pathLeft: `servers/add/`,
      indicator: openedProject.data.servers?.length || 0
    },
    {
      type: 'Apps',
      icon: 'devices',
      color: getColor('applications'),
      label: 'Applications',
      pathRight: `applications/`,
      pathLeft: `applications/add/`,
      indicator: openedProject.data.applications?.length || 0
    },
    {
      type: 'Services',
      icon: 'fillGearFill',
      color: getColor('service'),
      label: 'Services',
      pathRight: `services/`,
      pathLeft: `services/add/`,
      indicator: openedProject.data.services?.length || 0
    },
    {
      type: 'Keys',
      icon: 'key',
      color: getColor('sshKey'),
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/add/`,
      indicator: openedProject.data.ssh_keys?.length || 0
    },
    {
      type: 'Jobs',
      icon: 'alarmOn',
      color: getColor('cronJob'),
      label: 'Cron Jobs',
      pathRight: `cronjobs/`,
      pathLeft: `cronjobs/add/`,
      indicator: openedProject.data.cron_jobs?.length || 0
    },
    {
      type: 'Daemons',
      icon: 'eye2Line',
      color: getColor('daemon'),
      label: 'Daemons',
      pathRight: `daemons/`,
      pathLeft: `daemons/add/`,
      indicator: openedProject.data.daemons?.length || 0
    },
    {
      type: 'Rules',
      icon: 'security',
      color: getColor('network'),
      label: 'Network Rules',
      pathRight: `network/`,
      pathLeft: `network/add/`,
      indicator: openedProject.data.network_rules?.length || 0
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
                headerBackgroundColor={cardData.color}
                avatarWrapperBackgroundColor={cardData.color}
                showIndicator
                showViewButton
                showActionButton
                indicator={cardData.indicator}
                onClickView={handleNavigateTo(cardData.pathRight)}
                onClickAction={handleNavigateTo(cardData.pathLeft)}
                icon={cardData.icon}
                hideSubtitle
              />
            ))
          }
        </GridContainer>
      </Section>
    </ComponentContainer>
  )
}
export default ProjectSummary
