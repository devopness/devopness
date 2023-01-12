import React from 'react'

import { SdkModels } from '@devopness/sdk-js'

import {
  DrawerContainer,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
} from './styled'
import Card, { CardProps } from 'src/components/Card'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'

export interface DrawerContainerProps {
  active: boolean
  actionData: SdkModels.Action
}

export interface RelatedActionsProps extends CardProps {
  id: number
  actionButtonTooltip: string
  typeOfRelatedActions: 'parent' | 'children'
}

export interface ListCardsProps {
  relatedActions: RelatedActionsProps[]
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

const getStatusColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Completed:
      return {
        background: '#EDF9EE',
        borderLine: '#0CD356',
      }
    case SdkModels.ActionStatus.Failed:
      return {
        background: '#FFE8E8',
        borderLine: '#FD595C',
      }
    case SdkModels.ActionStatus.InProgress:
      return {
        background: '#FFF6EF',
        borderLine: '#FDB762',
      }
    case SdkModels.ActionStatus.Queued:
      return {
        background: '#EAECFC',
        borderLine: '#C1C7F4',
      }
    case SdkModels.ActionStatus.Pending:
      return {
        background: '#ffffff',
        borderLine: '#dfe4fd',
      }
    default:
      return {
        background: '#ffffff',
        borderLine: '#dfe4fd',
      }
  }
}

const findModuleColorsAndIcons = (currentResource: SdkModels.ResourceType) => {
  const resourceModule = moduleColorsAndIcons.find(({ resourceType }) => {
    return resourceType === currentResource.toLowerCase()
  })

  return resourceModule
}

const mountListRelatedActions = (
  relatedActions: SdkModels.Action['children'],
  typeOfRelatedActions: 'parent' | 'children'
): RelatedActionsProps[] => {
  const listRelatedActions = relatedActions.map(
    ({
      id,
      type_human_readable,
      resource_name,
      resource_type,
      resource_type_human_readable,
      status,
    }) => {
      const resourceModule = findModuleColorsAndIcons(resource_type)
      const isParent = typeOfRelatedActions === 'parent'
      const statusColor = getStatusColor(status)

      const icon = (resourceModule?.icon || '') as IconType
      const avatarWrapperBackgroundColor = resourceModule?.color || ''
      const headerBackgroundColor = statusColor.background
      const headerBorderBottomColor = statusColor.borderLine
      const title = resource_name || type_human_readable
      const subtitle = `${resource_type_human_readable}: ${type_human_readable}`
      const actionButtonTooltip = isParent
        ? 'The current action was triggered by this action'
        : 'This action was triggered by the current action'

      return {
        id,
        icon,
        avatarWrapperBackgroundColor,
        headerBackgroundColor,
        headerBorderBottomColor,
        title,
        subtitle,
        typeOfRelatedActions,
        actionButtonTooltip,
      }
    }
  )

  return listRelatedActions
}

const ListCards = ({ relatedActions }: ListCardsProps) => {
  const { navigate } = useLocation()

  const handleNavigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  return (
    <React.Fragment>
      {relatedActions.map((action) => (
        <Card
          key={`${action.title}_${action.id}`}
          title={action.title}
          subtitle={action.subtitle}
          icon={action.icon}
          headerBackgroundColor={action.headerBackgroundColor}
          headerBorderBottomColor={action.headerBorderBottomColor}
          avatarWrapperBackgroundColor={action.avatarWrapperBackgroundColor}
          onClickView={handleNavigateTo(`/actions/${action.id}`)}
          actionButton={action.typeOfRelatedActions}
          actionButtonTooltip={action.actionButtonTooltip}
          showViewButton
          showActionButton
        />
      ))}
    </React.Fragment>
  )
}

const ProgressViewerDrawer = ({ active, actionData }: DrawerContainerProps) => {
  const childrenRelatedActions = actionData?.children || []
  const parentRelatedActions = actionData?.parent ? [actionData.parent] : []
  const relatedActions = [
    ...mountListRelatedActions(parentRelatedActions, 'parent'),
    ...mountListRelatedActions(childrenRelatedActions, 'children'),
  ]

  return (
    <DrawerContainer active={active}>
      <DrawerHeader>
        <DrawerTitle>Related Actions</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        <ListCards relatedActions={relatedActions} />
      </DrawerBody>
    </DrawerContainer>
  )
}

export default ProgressViewerDrawer
