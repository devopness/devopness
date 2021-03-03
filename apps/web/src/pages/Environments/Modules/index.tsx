import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useEnvironments } from 'src/redux/environments'

import Card from 'src/components/Card'
import { getColor } from 'src/helpers/theme'
import {
  ComponentContainer,
  GridContainer,
  Section,
} from './styled'

interface ModuleCountProps {
  servers: number;
  applications: number;
  services: number;
  cron_jobs: number;
  daemons: number;
  network_rules: number;
  ssh_keys: number;
}

const handleNavigateTo = (modulePath: string) => () => {
  navigate(modulePath)
}

interface ModulesProps {
  projectId: string;
  environmentId: string;
}

const handleCountModuleList = (list?: unknown[]) => {
  if (Array.isArray(list)) {
    return list.length
  }
  return 0
}

const defaultModuleData: ModuleCountProps = {
  servers: 0,
  applications: 0,
  services: 0,
  cron_jobs: 0,
  daemons: 0,
  network_rules: 0,
  ssh_keys: 0
}

const Modules = ({ projectId, environmentId }: ModulesProps) => {
  const [moduleData, setModuleData] = useState<ModuleCountProps>(defaultModuleData)
  const { openedEnvironment } = useEnvironments()

  const navigationBase = {
    project: '/',
    projectEnvironment: '/'
  }

  if (projectId) {
    navigationBase.project = `/projects/${projectId}/`
    if (environmentId) {
      navigationBase.projectEnvironment = `/projects/${projectId}/environments/${environmentId}/`
    }
  }

  const schema = [
    {
      type: 'machines',
      icon: 'server',
      color: getColor('server'),
      backgroundColor: getColor('lightServer'),
      label: 'Server',
      pathRight: `${navigationBase.projectEnvironment}servers/`,
      pathLeft: `${navigationBase.projectEnvironment}servers/add/`,
      indicator: moduleData.servers
    },
    {
      type: 'Apps',
      icon: 'devices',
      color: getColor('applications'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: `${navigationBase.project}applications/`,
      pathLeft: `${navigationBase.project}applications/add/`,
      indicator: moduleData.applications
    },
    {
      type: 'Services',
      icon: 'fillGearFill',
      color: getColor('service'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: `${navigationBase.projectEnvironment}services/`,
      pathLeft: `${navigationBase.projectEnvironment}services/add/`,
      indicator: moduleData.services
    },
    {
      type: 'Keys',
      icon: 'key',
      color: getColor('sshKey'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: `${navigationBase.projectEnvironment}ssh-keys/`,
      pathLeft: `${navigationBase.projectEnvironment}ssh-keys/add/`,
      indicator: moduleData.ssh_keys
    },
    {
      type: 'Jobs',
      icon: 'alarmOn',
      color: getColor('cronJob'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: `${navigationBase.projectEnvironment}cronjobs/`,
      pathLeft: `${navigationBase.projectEnvironment}cronjobs/add/`,
      indicator: moduleData.cron_jobs
    },
    {
      type: 'Daemons',
      icon: 'eye2Line',
      color: getColor('daemon'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: `${navigationBase.projectEnvironment}daemons/`,
      pathLeft: `${navigationBase.projectEnvironment}daemons/add/`,
      indicator: moduleData.daemons
    },
    {
      type: 'Rules',
      icon: 'security',
      color: getColor('network'),
      backgroundColor: getColor('lightNetwork'),
      label: 'Network Rules',
      pathRight: `${navigationBase.projectEnvironment}network/`,
      pathLeft: `${navigationBase.projectEnvironment}network/add/`,
      indicator: moduleData.network_rules
    },
  ]

  useEffect(() => {
    if (openedEnvironment.data !== null) {
      const environmentData = openedEnvironment.data
      setModuleData({
        servers: handleCountModuleList(environmentData.servers),
        applications: handleCountModuleList(environmentData.applications),
        services: handleCountModuleList(environmentData.services),
        ssh_keys: handleCountModuleList(environmentData.ssh_keys),
        cron_jobs: handleCountModuleList(environmentData.cron_jobs),
        daemons: handleCountModuleList(environmentData.daemons),
        network_rules: handleCountModuleList(environmentData.network_rules),
      })
    }

    return () => {
      setModuleData(defaultModuleData)
    }
  }, [openedEnvironment.data])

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
