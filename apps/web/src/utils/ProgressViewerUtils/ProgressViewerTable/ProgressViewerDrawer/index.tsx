import React from 'react'

import { SdkModels } from '@devopness/sdk-js'

import {
  DrawerContainer,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
} from './styled'
import type { CardProps } from 'src/components/Card'
import Card from 'src/components/Card'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'

type DrawerContainerProps = {
  active: boolean
  actionData: SdkModels.Action
}
type RelatedActionsProps = Omit<CardProps, 'id'> & {
  id: number
  actionButtonTooltip: string
  typeOfRelatedActions: 'parent' | 'children'
}

type ListCardsProps = {
  relatedActions: RelatedActionsProps[]
}

const moduleColorsAndIcons = [
  {
    resourceType: SdkModels.ResourceType.Server,
    icon: 'server',
    color: getColor('tailwind.blue.500'),
    backgroundColor: getColor('lightServer'),
  },
  {
    resourceType: SdkModels.ResourceType.Application,
    icon: 'devices',
    color: getColor('tailwind.purple.500'),
    backgroundColor: getColor('lightApplications'),
  },
  {
    resourceType: SdkModels.ResourceType.Service,
    icon: 'fillGearFill',
    color: getColor('tailwind.brown.400'),
    backgroundColor: getColor('lightService'),
  },
  {
    resourceType: SdkModels.ResourceType.SshKey,
    icon: 'key',
    color: getColor('tailwind.red.400'),
    backgroundColor: getColor('lightSshKey'),
  },
  {
    resourceType: SdkModels.ResourceType.Cronjob,
    icon: 'alarmOn',
    color: getColor('tailwind.yellow.700'),
    backgroundColor: getColor('lightCronJob'),
  },
  {
    resourceType: SdkModels.ResourceType.Daemon,
    icon: 'eye2Line',
    color: getColor('tailwind.cyan.950'),
    backgroundColor: getColor('lightDaemon'),
  },
  {
    resourceType: SdkModels.ResourceType.NetworkRule,
    icon: 'security',
    color: getColor('tailwind.orange.500'),
    backgroundColor: getColor('lightNetworkRule'),
  },
]

const getStatusColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Completed:
      return {
        background: getColor('tailwind.green.100'),
        borderLine: getColor('tailwind.green.600'),
      }
    case SdkModels.ActionStatus.Failed:
      return {
        background: getColor('tailwind.red.100'),
        borderLine: getColor('tailwind.red.500'),
      }
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return {
        background: getColor('tailwind.blue.100'),
        borderLine: getColor('tailwind.blue.600'),
      }
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return {
        background: getColor('tailwind.yellow.100'),
        borderLine: getColor('tailwind.yellow.300'),
      }
    case SdkModels.ActionStatus.Skipped:
      return {
        background: getColor('tailwind.white'),
        borderLine: getColor('tailwind.gray.300'),
      }
    default:
      return {
        background: getColor('tailwind.white'),
        borderLine: getColor('tailwind.gray.300'),
      }
  }
}

const findModuleColorsAndIcons = (currentResource: SdkModels.ResourceType) => {
  const resourceModule = moduleColorsAndIcons.find(
    ({ resourceType }) => resourceType === currentResource.toLowerCase()
  )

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

function ListCards({ relatedActions }: ListCardsProps) {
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

function ProgressViewerDrawer({ active, actionData }: DrawerContainerProps) {
  const childrenRelatedActions = actionData?.children || []
  const parentRelatedActions = actionData?.parent
    ? [
        actionData.parent,
      ]
    : []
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
export type { RelatedActionsProps, DrawerContainerProps, ListCardsProps }
