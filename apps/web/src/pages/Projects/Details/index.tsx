import React, { useCallback } from 'react'

import { useProjects } from '../../../app/redux/projects'

import Card from '../../../components/Card'
import iconLoader from '../../../helpers/iconLoader'
import { getColor } from '../../../app/helpers/theme'
import {
  ComponentContainer,
  GridContainer,
  Section,
} from './styled'
import { navigate } from '@reach/router'

const ProjectSummary = () => {
  const { openedProject } = useProjects()

  const schema = [
    {
      type: 'Env',
      icon: iconLoader('cubes'),
      color: getColor('environment'),
      label: 'Environments',
      pathRight: `environments/`,
      pathLeft: `environments/add/`,
      indicator: openedProject.data.environments?.length || 0
    },
    {
      type: 'machines',
      icon: iconLoader('server'),
      color: getColor('server'),
      label: 'Server',
      pathRight: `servers/`,
      pathLeft: `servers/add/`,
      indicator: openedProject.data.servers?.length || 0
    },
    {
      type: 'Apps',
      icon: iconLoader('devices'),
      color: getColor('applications'),
      label: 'Applications',
      pathRight: `applications/`,
      pathLeft: `applications/add/`,
      indicator: openedProject.data.applications?.length || 0
    },
    {
      type: 'Services',
      icon: iconLoader('fillGearFill'),
      color: getColor('service'),
      label: 'Services',
      pathRight: `services/`,
      pathLeft: `services/add/`,
      indicator: openedProject.data.services?.length || 0
    },
    {
      type: 'Keys',
      icon: iconLoader('key'),
      color: getColor('sshKey'),
      label: 'SSH Keys',
      pathRight: `ssh-keys/`,
      pathLeft: `ssh-keys/add/`,
      indicator: openedProject.data.ssh_keys?.length || 0
    },
    {
      type: 'Jobs',
      icon: iconLoader('alarmOn'),
      color: getColor('cronJob'),
      label: 'Cron Jobs',
      pathRight: `cronjobs/`,
      pathLeft: `cronjobs/add/`,
      indicator: openedProject.data.cron_jobs?.length || 0
    },
    {
      type: 'Daemons',
      icon: iconLoader('eye2Line'),
      color: getColor('daemon'),
      label: 'Daemons',
      pathRight: `daemons/`,
      pathLeft: `daemons/add/`,
      indicator: openedProject.data.daemons?.length || 0
    },
    {
      type: 'Rules',
      icon: iconLoader('security'),
      color: getColor('network'),
      label: 'Network Rules',
      pathRight: `network/`,
      pathLeft: `network/add/`,
      indicator: openedProject.data.network_rules?.length || 0
    },
  ]

  const handleNavigateTo = useCallback((modulePath: string) => (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    navigate(`/projects/${openedProject.data?.id}/${modulePath}`)
  }, [])

  return (
    <ComponentContainer>
      <Section>
        <GridContainer>
          {
            schema.map((cardData) => (
              <Card
                key={cardData.label}
                title={cardData.label}
                color={cardData.color}
                cardType='default'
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
