import React, { useState, useEffect, useMemo } from 'react'

import { useEnvironments } from 'src/redux/environments'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'

import Servers from 'src/pages/Servers'

import { getColor } from 'src/helpers/theme'

import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

interface ModuleCountProps {
  servers: number
  applications: number
  services: number
  cron_jobs: number
  daemons: number
  network_rules: number
  ssh_keys: number
}

interface ModulesProps {
  projectId: string
  environmentId: string
}

interface ListCardsProps {
  environmentModules: {
    type: string
    icon: string
    color: any
    backgroundColor: any
    label: string
    pathRight: string
    pathLeft: string
    indicator: number
  }[]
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
  ssh_keys: 0,
}

const ListCards = ({ environmentModules }: ListCardsProps) => {
  const { navigate } = useLocation()

  const handleNavigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {environmentModules.map((environmentModule) => (
        <Card
          key={environmentModule.label}
          title={environmentModule.label}
          headerBackgroundColor={environmentModule.backgroundColor}
          avatarWrapperBackgroundColor={environmentModule.color}
          showIndicator
          showViewButton
          showActionButton
          indicator={environmentModule.indicator}
          onClickView={handleNavigateTo(environmentModule.pathRight)}
          onClickAction={handleNavigateTo(environmentModule.pathLeft)}
          icon={environmentModule.icon}
          actionButton="add"
          hideSubtitle
        />
      ))}
    </React.Fragment>
  )
}

const Modules = ({ projectId, environmentId }: ModulesProps) => {
  const [moduleData, setModuleData] = useState<ModuleCountProps>(
    defaultModuleData
  )
  const { openedEnvironment } = useEnvironments()
  const [, setPersistedProjectOnboarding] = usePersistedLocalStorage(
    '@project_on_boarding',
    'false'
  )
  const navigationBase = {
    projectEnvironment: '/',
  }

  if (projectId && environmentId) {
    navigationBase.projectEnvironment = `/projects/${projectId}/environments/${environmentId}/`
  }

  const environmentModules = [
    {
      type: 'machines',
      icon: 'server',
      color: getColor('server'),
      backgroundColor: getColor('lightServer'),
      label: 'Servers',
      pathRight: `${navigationBase.projectEnvironment}servers/`,
      pathLeft: `${navigationBase.projectEnvironment}servers/add/`,
      indicator: moduleData.servers,
    },
    {
      type: 'Apps',
      icon: 'devices',
      color: getColor('applications'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: `${navigationBase.projectEnvironment}applications/`,
      pathLeft: `${navigationBase.projectEnvironment}applications/add/`,
      indicator: moduleData.applications,
    },
    {
      type: 'Services',
      icon: 'fillGearFill',
      color: getColor('service'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: `${navigationBase.projectEnvironment}services/`,
      pathLeft: `${navigationBase.projectEnvironment}services/add/`,
      indicator: moduleData.services,
    },
    {
      type: 'Keys',
      icon: 'key',
      color: getColor('sshKey'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: `${navigationBase.projectEnvironment}ssh-keys/`,
      pathLeft: `${navigationBase.projectEnvironment}ssh-keys/add/`,
      indicator: moduleData.ssh_keys,
    },
    {
      type: 'Jobs',
      icon: 'alarmOn',
      color: getColor('cronJob'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: `${navigationBase.projectEnvironment}cronjobs/`,
      pathLeft: `${navigationBase.projectEnvironment}cronjobs/add/`,
      indicator: moduleData.cron_jobs,
    },
    {
      type: 'Daemons',
      icon: 'eye2Line',
      color: getColor('daemon'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: `${navigationBase.projectEnvironment}daemons/`,
      pathLeft: `${navigationBase.projectEnvironment}daemons/add/`,
      indicator: moduleData.daemons,
    },
    {
      type: 'Rules',
      icon: 'security',
      color: getColor('network'),
      backgroundColor: getColor('lightNetwork'),
      label: 'Network Rules',
      pathRight: `${navigationBase.projectEnvironment}network/`,
      pathLeft: `${navigationBase.projectEnvironment}network/add/`,
      indicator: moduleData.network_rules,
    },
  ]

  const haveActiveServers = useMemo(() => {
    if (openedEnvironment.data !== null) {
      const servers = openedEnvironment.data.servers || []
      const serverActive = servers.find((server) => server.active)
      return Boolean(serverActive)
    }
    return false
  }, [openedEnvironment.data])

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
    setPersistedProjectOnboarding('false')

    return () => {
      setModuleData(defaultModuleData)
    }
  }, [openedEnvironment.data])

  return (
    <>
      {!openedEnvironment.loading && !haveActiveServers && (
        <Servers.NoActiveServers />
      )}
      {(openedEnvironment.loading || haveActiveServers) && (
        <CardContainer>
          {(openedEnvironment.loading || !openedEnvironment.data) && [
            Array.from(Array(7)).map((_, index) => (
              <CardLoading key={`cardloading_${index}`} />
            )),
          ]}
          {!openedEnvironment.loading && openedEnvironment.data && (
            <ListCards environmentModules={environmentModules} />
          )}
        </CardContainer>
      )}
    </>
  )
}

export default Modules
