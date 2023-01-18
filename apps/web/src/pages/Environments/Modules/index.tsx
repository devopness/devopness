import React, { useState, useEffect, useMemo } from 'react'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import { Analytics } from 'src/helpers/Analytics'
import { IF } from 'src/helpers/conditions'
import { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import Servers from 'src/pages/Servers'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'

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
    icon: IconType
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
          avatarWrapperBackgroundColor={environmentModule.color}
          headerBackgroundColor={environmentModule.backgroundColor}
          headerBorderBottomColor={environmentModule.color}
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
  const [moduleData, setModuleData] =
    useState<ModuleCountProps>(defaultModuleData)
  const { data: environment, isLoading } = useBreadcrumbState(
    useEnvironment(int(environmentId), {
      revalidateOnFocus: true,
      revalidateIfStale: true,
    })
  )
  const navigationBase = {
    projectEnvironment: '/',
  }

  if (projectId && environmentId) {
    navigationBase.projectEnvironment = `/projects/${projectId}/environments/${environmentId}/`
  }

  const environmentModules: ListCardsProps['environmentModules'] = [
    {
      icon: 'server',
      color: getColor('server'),
      backgroundColor: getColor('lightServer'),
      label: 'Servers',
      pathRight: `${navigationBase.projectEnvironment}servers/`,
      pathLeft: `${navigationBase.projectEnvironment}servers/add/`,
      indicator: moduleData.servers,
    },
    {
      icon: 'devices',
      color: getColor('applications'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: `${navigationBase.projectEnvironment}applications/`,
      pathLeft: `${navigationBase.projectEnvironment}applications/add/`,
      indicator: moduleData.applications,
    },
    {
      icon: 'fillGearFill',
      color: getColor('service'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: `${navigationBase.projectEnvironment}services/`,
      pathLeft: `${navigationBase.projectEnvironment}services/add/`,
      indicator: moduleData.services,
    },
    {
      icon: 'key',
      color: getColor('sshKey'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: `${navigationBase.projectEnvironment}ssh-keys/`,
      pathLeft: `${navigationBase.projectEnvironment}ssh-keys/add/`,
      indicator: moduleData.ssh_keys,
    },
    {
      icon: 'alarmOn',
      color: getColor('cronJob'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: `${navigationBase.projectEnvironment}cronjobs/`,
      pathLeft: `${navigationBase.projectEnvironment}cronjobs/add/`,
      indicator: moduleData.cron_jobs,
    },
    {
      icon: 'eye2Line',
      color: getColor('daemon'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: `${navigationBase.projectEnvironment}daemons/`,
      pathLeft: `${navigationBase.projectEnvironment}daemons/add/`,
      indicator: moduleData.daemons,
    },
    {
      icon: 'security',
      color: getColor('networkRule'),
      backgroundColor: getColor('lightNetworkRule'),
      label: 'Network Rules',
      pathRight: `${navigationBase.projectEnvironment}network-rules/`,
      pathLeft: `${navigationBase.projectEnvironment}network-rules/add/`,
      indicator: moduleData.network_rules,
    },
  ]

  const hasActiveServers = useMemo(() => {
    if (environment) {
      const servers = environment?.servers
      const serverActive = servers.find((server) => server.active)
      return Boolean(serverActive)
    }
    return false
  }, [environment])

  useEffect(() => {
    if (environment) {
      const environmentData = environment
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
  }, [environment])

  const showData = environment?.id === parseInt(environmentId)

  useEffect(() => {
    if (!hasActiveServers) {
      Analytics.trackActionEvent('Environment Kickoff', {
        environment_type: environment?.type,
      })
    }
  }, [hasActiveServers])

  if (hasActiveServers || isLoading) {
    return (
      <CardContainer>
        <IF
          condition={!showData || isLoading}
          conponent={[
            Array.from(Array(7)).map((_, index) => (
              <CardLoading key={`cardloading_${index}`} />
            )),
          ]}
        />
        <IF
          condition={showData && !isLoading}
          conponent={<ListCards environmentModules={environmentModules} />}
        />
      </CardContainer>
    )
  }
  return (
    <Servers.NoActiveServers showServerList={!!environment?.servers?.length} />
  )
}

export default Modules
