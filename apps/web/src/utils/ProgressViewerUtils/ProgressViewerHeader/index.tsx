import React, { useEffect, useMemo, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import type { ProgressViewerHeaderData } from 'src/components/ProgressViewerHeader'
import ProgressViewerHeaderComponent from 'src/components/ProgressViewerHeader'
import {
  resourceTypeToIcon,
  resourceTypeToColor,
  resourceTypePluralOptions,
  formatResourceTypePluralToSingular,
} from 'src/constants/resourceTypes'
import type { ResourceType } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useAction from 'src/services/hooks/action'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

const MODULE_ICONS = resourceTypePluralOptions
  .map((resourceTypePlural) =>
    formatResourceTypePluralToSingular(resourceTypePlural)
  )
  .reduce<Record<ResourceType, ProgressViewerHeaderData['moduleIcon']>>(
    (schema, resourceType) => ({
      ...schema,
      [resourceType]: {
        iconName: resourceTypeToIcon[resourceType],
        bgColorIcon: getColor(resourceTypeToColor[resourceType]),
      },
    }),
    {} as Record<ResourceType, ProgressViewerHeaderData['moduleIcon']>
  )

const getModuleIcon = (
  resourceType: 'deployment' | ResourceType | undefined
) =>
  isDefined(resourceType) && isObjectKeyValidator(MODULE_ICONS)(resourceType)
    ? MODULE_ICONS[resourceType]
    : MODULE_ICONS.application

interface ProgressViewerHeaderProps {
  actionId: string
}

const buildModuleSubDescription = (
  moduleName: string,
  actionTypeHumanReadable: string
) => `${moduleName}: ${actionTypeHumanReadable}`

function ProgressViewerHeader({ actionId }: ProgressViewerHeaderProps) {
  const [
    pollData,
    setPollData,
  ] = useState(true)
  const { navigate, location } = useLocation()
  const { notifyError403 } = useNotifications()
  const { openedAction, isLoading } = useBreadcrumbState(
    useAction(actionId, {
      refreshInterval: pollData ? 10000 : 0,
      refreshWhenHidden: pollData,
      onError: (error) => {
        const isUnauthorizedAction = error.status === 403
        if (isUnauthorizedAction) {
          const hasValidHistory = location?.state?.previous_href
          hasValidHistory ? navigate(-1) : navigate('/projects')
          notifyError403(error)
        }
      },
    })
  )
  const { Failed, Completed } = SdkModels.ActionStatus

  useEffect(() => {
    if (!isDefined(openedAction)) return

    const isActionFinished = [
      Failed,
      Completed,
    ].includes(openedAction.status)
    setPollData(!isActionFinished)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedAction?.status,
  ])

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(
    () => ({
      actionTypeHumanReadable: openedAction?.type_human_readable || '',
      moduleName: openedAction?.resource?.type_human_readable || '',
      moduleIcon: getModuleIcon(openedAction?.resource?.type),
      registeredModuleName: openedAction?.resource?.data?.name,
      showModuleSubDescription: true,
      environmentName: openedAction?.environment?.name || '',
      status: openedAction?.status || SdkModels.ActionStatus.Pending,
      statusHumanReadable: openedAction?.status_human_readable || 'Pending',
      startedAt: formatDateTime(openedAction?.started_at),
      triggeredBy: openedAction?.triggered_from?.name || '',
      successCounter: openedAction?.summary?.targets.completed || 0,
      failedCounter: openedAction?.summary?.targets.failed || 0,
      isLoading,
      data: openedAction?.action_data,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      openedAction,
    ]
  )

  // This piece of code is a prototype to show relevant additional information in `Action` page (for more details, see: https://devopness.atlassian.net/browse/DVN-13352)
  // In this case, only show for `Application` resource type, that has a `commit` information (for more details, see: https://devopness.atlassian.net/browse/DVN-12561)
  // This is a temporary solution, and will be refactored in the future, following best practices, like:
  // - Solution more generic for all resource types
  const moduleSubDescriptions = useMemo(
    () => [
      {
        content: buildModuleSubDescription(
          progressViewerHeader.moduleName,
          progressViewerHeader.actionTypeHumanReadable
        ),
      },
      {
        content: progressViewerHeader?.data?.commit.message,
        link: progressViewerHeader?.data?.commit.url,
      },
    ],
    [
      progressViewerHeader.moduleName,
      progressViewerHeader.actionTypeHumanReadable,
      progressViewerHeader?.data?.commit.message,
      progressViewerHeader?.data?.commit.url,
    ]
  )

  return (
    <ProgressViewerHeaderComponent
      actionTypeHumanReadable={progressViewerHeader.actionTypeHumanReadable}
      moduleName={progressViewerHeader.moduleName}
      moduleIcon={progressViewerHeader.moduleIcon}
      registeredModuleName={progressViewerHeader.registeredModuleName}
      environmentName={progressViewerHeader.environmentName}
      status={progressViewerHeader.status}
      statusHumanReadable={progressViewerHeader.statusHumanReadable}
      startedAt={progressViewerHeader.startedAt}
      triggeredBy={progressViewerHeader.triggeredBy}
      successCounter={progressViewerHeader.successCounter}
      failedCounter={progressViewerHeader.failedCounter}
      moduleSubDescription={moduleSubDescriptions}
      isLoading={progressViewerHeader.isLoading}
      showModuleSubDescription={progressViewerHeader.showModuleSubDescription}
    />
  )
}

export default ProgressViewerHeader
export { buildModuleSubDescription, getModuleIcon }
