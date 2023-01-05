import React, { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import {
  DrawerContainer,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
} from './styled'
import EMPTY_GIF from 'src/assets/images/effect_load_starship_devopness-done.gif'
import Card, { CardProps } from 'src/components/Card'
import EmptyData from 'src/components/EmptyData'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'
import useActions from 'src/services/hooks/actions'

export interface DrawerContainerProps {
  active: boolean
}

export interface RecentActionsProps extends CardProps {
  id: number
}

export interface ListCardsProps {
  recentActions: RecentActionsProps[]
}

const moduleColorsAndIcons = [
  {
    resourceType: SdkModels.ResourceType.Server,
    icon: 'server',
    color: getColor('server'),
    backgroundColor: getColor('lightServer'),
  },
  {
    resourceType: SdkModels.ResourceType.Application,
    icon: 'devices',
    color: getColor('applications'),
    backgroundColor: getColor('lightApplications'),
  },
  {
    resourceType: SdkModels.ResourceType.Service,
    icon: 'fillGearFill',
    color: getColor('service'),
    backgroundColor: getColor('lightService'),
  },
  {
    resourceType: SdkModels.ResourceType.SshKey,
    icon: 'key',
    color: getColor('sshKey'),
    backgroundColor: getColor('lightSshKey'),
  },
  {
    resourceType: SdkModels.ResourceType.Cronjob,
    icon: 'alarmOn',
    color: getColor('cronJob'),
    backgroundColor: getColor('lightCronJob'),
  },
  {
    resourceType: SdkModels.ResourceType.Daemon,
    icon: 'eye2Line',
    color: getColor('daemon'),
    backgroundColor: getColor('lightDaemon'),
  },
  {
    resourceType: SdkModels.ResourceType.NetworkRule,
    icon: 'security',
    color: getColor('networkRule'),
    backgroundColor: getColor('lightNetworkRule'),
  },
]

const statusColors = {
  [SdkModels.ActionStatus.Completed]: {
    background: '#EDF9EE',
    borderLine: '#0CD356',
  },
  [SdkModels.ActionStatus.Failed]: {
    background: '#FFE8E8',
    borderLine: '#FD595C',
  },
  [SdkModels.ActionStatus.InProgress]: {
    background: '#FFF6EF',
    borderLine: '#FDB762',
  },
  [SdkModels.ActionStatus.Queued]: {
    background: '#F5F6FF',
    borderLine: '#E3E8F9',
  },
  [SdkModels.ActionStatus.Pending]: {
    background: '#F5F6FF',
    borderLine: '#E3E8F9',
  },
}

const findModuleColorsAndIcons = (currentResource: SdkModels.ResourceType) => {
  const resourceModule = moduleColorsAndIcons.find(({ resourceType }) => {
    return resourceType === currentResource
  })

  return resourceModule
}

const mountListActions = (actions: SdkModels.ActionRelation[]) => {
  const listActions: RecentActionsProps[] = actions.map(
    ({ id, status, resource, type_human_readable }) => {
      const { Deployment, Application } = SdkModels.ResourceType
      const currentResource = resource.type_human_readable.toLowerCase()

      const resourceModule =
        currentResource === Deployment
          ? findModuleColorsAndIcons(Application)
          : findModuleColorsAndIcons(currentResource as SdkModels.ResourceType)

      const statusColor = statusColors[status as SdkModels.ActionStatus]
      const title = resource.data?.name
        ? `${resource.type_human_readable}: ${resource.data?.name}`
        : resource.type_human_readable
      return {
        id,
        icon: resourceModule?.icon,
        avatarWrapperBackgroundColor: resourceModule?.color ?? '',
        headerBackgroundColor: statusColor.background,
        headerBorderBottomColor: statusColor.borderLine,
        title: title,
        subtitle: type_human_readable,
      }
    }
  )

  return listActions
}

const ListCards = ({ recentActions }: ListCardsProps) => {
  const { navigate } = useLocation()

  const handleNavigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {recentActions.map((action) => (
        <Card
          key={`${action.title}${action.id}`}
          title={action.title}
          subtitle={action.subtitle}
          icon={action.icon}
          headerBackgroundColor={action.headerBackgroundColor}
          headerBorderBottomColor={action.headerBorderBottomColor}
          avatarWrapperBackgroundColor={action.avatarWrapperBackgroundColor}
          showViewButton
          onClickView={handleNavigateTo(`/actions/${action.id}`)}
        />
      ))}
    </React.Fragment>
  )
}

const ProgressViewerDrawer = ({ active }: DrawerContainerProps) => {
  const { actions } = useActions()

  const sortActions = (actions: SdkModels.ActionRelation[]) => {
    return actions.sort((a, b) => {
      return moment(b.created_at).unix() - moment(a.created_at).unix()
    })
  }

  const recentActions: RecentActionsProps[] = useMemo(() => {
    if (actions?.data.length) {
      const actionData: SdkModels.ActionRelation[] = actions?.data
      return mountListActions(sortActions(actionData))
    }
    return []
  }, [actions?.data])

  return (
    <DrawerContainer active={active}>
      <DrawerHeader>
        <DrawerTitle>Recent actions</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        {recentActions.length > 0 && (
          <ListCards recentActions={recentActions} />
        )}
        {recentActions.length === 0 && (
          <EmptyData
            image={EMPTY_GIF}
            message="You don't have any actions created recently."
          />
        )}
      </DrawerBody>
    </DrawerContainer>
  )
}

export default ProgressViewerDrawer
