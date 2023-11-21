import React, { useState, useEffect, useMemo } from 'react'

import path from 'path'

import Card from 'src/components/Card'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'
import { Analytics } from 'src/helpers/Analytics'
import { IF } from 'src/helpers/conditions'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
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
  networks: number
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
  networks: 0,
}

function ListCards({ environmentModules }: ListCardsProps) {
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

function Modules({ projectId, environmentId }: ModulesProps) {
  const { notifyWarning } = useNotifications()
  const [
    shouldNotify,
    setShouldNotify,
  ] = useState(true)
  const [
    moduleData,
    setModuleData,
  ] = useState<ModuleCountProps>(defaultModuleData)
  const {
    data: environment,
    isLoading,
    isValidating,
  } = useBreadcrumbState(
    useEnvironment(int(environmentId), {
      revalidateOnFocus: true,
      revalidateIfStale: true,
    })
  )
  const navigationBase = {
    projectEnvironment:
      projectId && environmentId
        ? path.join('/', 'projects', projectId, 'environments', environmentId)
        : '/',
  }

  const environmentModules: ListCardsProps['environmentModules'] = [
    {
      icon: 'server',
      color: getColor('tailwind.blue.500'),
      backgroundColor: getColor('lightServer'),
      label: 'Servers',
      pathRight: path.join(navigationBase.projectEnvironment, 'servers'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'servers', 'add'),
      indicator: moduleData.servers,
    },
    {
      icon: 'devices',
      color: getColor('tailwind.purple.500'),
      backgroundColor: getColor('lightApplications'),
      label: 'Applications',
      pathRight: path.join(navigationBase.projectEnvironment, 'applications'),
      pathLeft: path.join(
        navigationBase.projectEnvironment,
        'applications',
        'add'
      ),
      indicator: moduleData.applications,
    },
    {
      icon: 'fillGearFill',
      color: getColor('tailwind.brown.400'),
      backgroundColor: getColor('lightService'),
      label: 'Services',
      pathRight: path.join(navigationBase.projectEnvironment, 'services'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'services', 'add'),
      indicator: moduleData.services,
    },
    {
      icon: 'key',
      color: getColor('tailwind.red.400'),
      backgroundColor: getColor('lightSshKey'),
      label: 'SSH Keys',
      pathRight: path.join(navigationBase.projectEnvironment, 'ssh-keys'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'ssh-keys', 'add'),
      indicator: moduleData.ssh_keys,
    },
    {
      icon: 'alarmOn',
      color: getColor('tailwind.yellow.700'),
      backgroundColor: getColor('lightCronJob'),
      label: 'Cron Jobs',
      pathRight: path.join(navigationBase.projectEnvironment, 'cronjobs'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'cronjobs', 'add'),
      indicator: moduleData.cron_jobs,
    },
    {
      icon: 'eye2Line',
      color: getColor('tailwind.cyan.950'),
      backgroundColor: getColor('lightDaemon'),
      label: 'Daemons',
      pathRight: path.join(navigationBase.projectEnvironment, 'daemons'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'daemons', 'add'),
      indicator: moduleData.daemons,
    },
    {
      icon: 'security',
      color: getColor('tailwind.orange.500'),
      backgroundColor: getColor('lightNetworkRule'),
      label: 'Network Rules',
      pathRight: path.join(navigationBase.projectEnvironment, 'network-rules'),
      pathLeft: path.join(
        navigationBase.projectEnvironment,
        'network-rules',
        'add'
      ),
      indicator: moduleData.network_rules,
    },
    {
      icon: 'network',
      color: getColor('tailwind.cyan.350'),
      backgroundColor: getColor('lightNetwork'),
      label: 'Networks',
      pathRight: path.join(navigationBase.projectEnvironment, 'networks'),
      pathLeft: path.join(navigationBase.projectEnvironment, 'networks', 'add'),
      indicator: moduleData.networks,
    },
  ]

  const hasActiveServers = useMemo(() => {
    const activeServers = environment?.servers?.find((server) => server.active)
    return Boolean(activeServers)
  }, [
    environment,
  ])

  useEffect(() => {
    if (shouldNotify && !isValidating && environment?.is_archived) {
      notifyWarning(
        'Environment Archived: This environment is currently in read-only mode. Unarchive to restore full access and functionalities'
      )
      setShouldNotify(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    environment,
  ])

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
        networks: handleCountModuleList(environmentData.networks),
      })
    }

    return () => {
      setModuleData(defaultModuleData)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    environment,
  ])

  const showData = environment?.id === parseInt(environmentId)

  useEffect(() => {
    if (!hasActiveServers) {
      Analytics.trackActionEvent('Environment Kickoff', {
        environment_type: environment?.type,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    hasActiveServers,
  ])

  if (hasActiveServers || isLoading) {
    return (
      <CardContainer>
        <IF
          condition={!showData || isLoading}
          component={[
            Array.from(Array(7)).map((_, index) => (
              <CardLoading key={`cardloading_${index}`} />
            )),
          ]}
        />
        <IF
          condition={showData && !isLoading}
          component={<ListCards environmentModules={environmentModules} />}
        />
      </CardContainer>
    )
  }
  return (
    <Servers.NoActiveServers showServerList={!!environment?.servers?.length} />
  )
}

export default Modules
