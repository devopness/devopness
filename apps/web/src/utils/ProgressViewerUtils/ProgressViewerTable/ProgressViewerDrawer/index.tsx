import React from 'react'
import { SdkModels } from '@devopness/sdk-js'
import type { CardProps } from '@devopness/ui-react'
import { Card, IconComponent as Icon } from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralOptions,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { joinPaths } from 'src/utils/joinPaths'
import { isObjectKeyValidator } from 'src/utils/type-guards'

import {
  DrawerBody,
  DrawerContainer,
  DrawerHeader,
  DrawerTitle,
} from './styled'

type DrawerContainerProps = {
  active: boolean
  actionData: SdkModels.Action | undefined
}

type RelatedActionsProps = Omit<CardProps, 'id'> & {
  id: NonNullable<CardProps['id']>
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
    color: resourceTypeToColor[resourceType],
    backgroundColor: resourceTypeToBackgroundColor[resourceType],
  }))

const getStatusColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Completed:
      return {
        backgroundColor: 'green.100',
        borderBottomColor: 'green.600',
      } as const satisfies CardProps['headerProps']
    case SdkModels.ActionStatus.Failed:
      return {
        backgroundColor: 'red.100',
        borderBottomColor: 'red.500',
      } as const satisfies CardProps['headerProps']
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return {
        backgroundColor: 'blue.100',
        borderBottomColor: 'blue.600',
      } as const satisfies CardProps['headerProps']
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return {
        backgroundColor: 'amber.10',
        borderBottomColor: 'amber.300',
      } as const satisfies CardProps['headerProps']
    case SdkModels.ActionStatus.Skipped:
      return {
        backgroundColor: 'white',
        borderBottomColor: 'purple.300',
      } as const satisfies CardProps['headerProps']
    default:
      return {
        backgroundColor: 'white',
        borderBottomColor: 'purple.300',
      } as const satisfies CardProps['headerProps']
  }
}

const findModuleColorsAndIcons = (currentResource: SdkModels.ResourceType) => {
  const resourceModule = moduleColorsAndIcons.find(
    ({ resourceType }) => resourceType === currentResource.toLowerCase()
  )

  return resourceModule
}

/** Indicator Icon size in pixels */
const INDICATOR_ICON_SIZE = 20

function getIndicatorIcon(status: SdkModels.ActionStatus) {
  const iconName = isObjectKeyValidator(actionStatusToIcon)(status)
    ? actionStatusToIcon[status]
    : 'more'
  const iconColor = isObjectKeyValidator(actionStatusToColor)(status)
    ? actionStatusToColor[status]
    : undefined

  return (
    <Icon
      color={iconColor}
      name={iconName}
      size={INDICATOR_ICON_SIZE}
    />
  )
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

      const icon = resourceModule?.icon
      const avatarWrapperBackgroundColor = resourceModule?.color
      const title = resource_name || type_human_readable
      const subtitle = `${resource_type_human_readable}: ${type_human_readable}`
      const actionButtonTooltip = isParent
        ? 'The current action was triggered by this action'
        : 'This action was triggered by the current action'
      const indicator = getIndicatorIcon(status)

      return {
        id: String(id),
        icon: {
          name: icon,
          size: 23,
        },
        avatarProps: {
          backgroundColor: avatarWrapperBackgroundColor ?? 'transparent',
        },
        headerProps: statusColor,
        title,
        subtitle,
        footer: [
          {
            icon: {
              name: typeOfRelatedActions,
              size: 20,
            },
            tooltip: actionButtonTooltip,
          },
        ],
        indicator,
      } satisfies RelatedActionsProps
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
          url={{
            as: Link,
            target: '_self',
            to: joinPaths(['/', 'actions', String(actionId) as ':actionId']),
          }}
          footer={[
            ...(action.footer ?? []),
            {
              label: {
                content: 'view',
                style: {
                  fontSize: '0.813rem',
                },
              },
              url: {
                as: Link,
                target: '_self',
                to: joinPaths([
                  '/',
                  'actions',
                  String(actionId) as ':actionId',
                ]),
              },
            },
          ]}
        />
      ))}
    </React.Fragment>
  )
}

function ProgressViewerDrawer({ active, actionData }: DrawerContainerProps) {
  const childrenRelatedActions = actionData?.children || []
  const parentRelatedActions = actionData?.parent ? [actionData.parent] : []
  const relatedActions = [
    ...mountListRelatedActions(parentRelatedActions, 'parent'),
    ...mountListRelatedActions(childrenRelatedActions, 'children'),
  ]

  return (
    <DrawerContainer $active={active}>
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
export type { DrawerContainerProps, ListCardsProps, RelatedActionsProps }
