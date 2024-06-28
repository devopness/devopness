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
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import {
  resourceTypePluralOptions,
  formatResourceTypePluralToSingular,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader, { LOADING_ICON_DEFAULT_SIZE } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type DrawerContainerProps = {
  active: boolean
  actionData: SdkModels.Action | undefined
}

type RelatedActionsProps = Omit<CardProps, 'id'> & {
  id: number
  actionButtonTooltip: string
  typeOfRelatedActions: 'parent' | 'children'
}

type ListCardsProps = {
  relatedActions: RelatedActionsProps[]
}

const moduleColorsAndIcons = resourceTypePluralOptions
  .map((resourceTypePlural) =>
    formatResourceTypePluralToSingular(resourceTypePlural)
  )
  .map((resourceType) => ({
    resourceType: resourceType,
    icon: resourceTypeToIcon[resourceType],
    color: getColor(resourceTypeToColor[resourceType]),
    backgroundColor: getColor(resourceTypeToBackgroundColor[resourceType]),
  }))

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
        borderLine: getColor('tailwind.purple.300'),
      }
    default:
      return {
        background: getColor('tailwind.white'),
        borderLine: getColor('tailwind.purple.300'),
      }
  }
}

const findModuleColorsAndIcons = (currentResource: SdkModels.ResourceType) => {
  const resourceModule = moduleColorsAndIcons.find(
    ({ resourceType }) => resourceType === currentResource.toLowerCase()
  )

  return resourceModule
}

function getIndicatorIcon(status: SdkModels.ActionStatus) {
  const iconName = isObjectKeyValidator(actionStatusToIcon)(status)
    ? actionStatusToIcon[status]
    : 'more'
  const iconColor = isObjectKeyValidator(actionStatusToColor)(status)
    ? actionStatusToColor[status]
    : undefined
  const iconSize = iconName === 'loading' ? LOADING_ICON_DEFAULT_SIZE : 14

  return iconLoader(iconName, iconSize, iconColor)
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
      const indicator = getIndicatorIcon(status)
      const indicatorColor = getColor(actionStatusToColor[status])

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
        indicator,
        indicatorColor,
      }
    }
  )

  return listRelatedActions
}

function ListCards({ relatedActions }: ListCardsProps) {
  return (
    <React.Fragment>
      {relatedActions.map(({ id: actionId, ...action }) => (
        <Card
          {...action}
          key={`${action.title}_${actionId}`}
          viewUrl={joinPaths([
            '/',
            'actions',
            String(actionId) as ':actionId',
          ])}
          actionButton={action.typeOfRelatedActions}
          showIndicator
          showViewButton
          showActionButton
          titleProps={{
            style: {
              fontSize: '14px',
            },
          }}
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
        <DrawerTitle>related actions</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        <ListCards relatedActions={relatedActions} />
      </DrawerBody>
    </DrawerContainer>
  )
}

export default ProgressViewerDrawer
export type { RelatedActionsProps, DrawerContainerProps, ListCardsProps }
