import { useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { ProgressViewerHeaderData } from 'src/components/ProgressViewerHeader'
import ProgressViewerHeaderComponent from 'src/components/ProgressViewerHeader'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralOptions,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import type { useAction } from 'src/services/hooks/action'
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
  action: ReturnType<typeof useAction>['data']
  isLoading: ReturnType<typeof useAction>['isLoading']
  retryAction?: ReturnType<typeof useAction>['retryAction']
}

const buildModuleSubDescription = (
  moduleName: string,
  actionTypeHumanReadable: string
) => `${moduleName}: ${actionTypeHumanReadable}`

function ProgressViewerHeader({
  action: openedAction,
  isLoading,
  retryAction,
}: ProgressViewerHeaderProps) {
  const { triggerNotification, notifyResponseErrors } = useNotifications()
  const navigate = useNavigate()

  const handleRetryAction = async () => {
    if (openedAction?.id && retryAction) {
      navigate({ to: `/actions/${openedAction.id}/retry` })
    }
  }

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(() => {
    // Determine action context and name
    let actionContext: ProgressViewerHeaderData['actionContext'] = 'environment'
    let actionContextName = ''

    if (openedAction?.environment) {
      actionContext = 'environment'
      actionContextName = openedAction.environment.name
    } else if (openedAction?.project) {
      actionContext = 'project'
      actionContextName = openedAction.project.name
    } else if (openedAction?.organization) {
      actionContext = 'organization'
      actionContextName = openedAction.organization.name
    }

    return {
      actionTypeHumanReadable: openedAction?.type_human_readable || '',
      moduleName: openedAction?.resource?.type_human_readable || '',
      moduleIcon: getModuleIcon(openedAction?.resource?.type),
      registeredModuleName: openedAction?.resource?.data?.name,
      showModuleSubDescription: true,
      actionContext,
      actionContextName,
      status: openedAction?.status || SdkModels.ActionStatus.Pending,
      statusHumanReadable: openedAction?.status_human_readable || 'Pending',
      statusReasonHumanReadable:
        openedAction?.status_reason_human_readable || '',
      startedAt: formatDateTime(openedAction?.started_at),
      triggeredBy: openedAction?.triggered_from?.name || '',
      triggerComment: openedAction?.trigger_comment || '',
      successCounter: openedAction?.summary?.targets.completed || 0,
      failedCounter: openedAction?.summary?.targets.failed || 0,
      isLoading,
      data: openedAction?.action_data,
      retryOf: openedAction?.retry_of,
      retryAction: handleRetryAction,
    }
  }, [
    openedAction,
    isLoading,
    handleRetryAction,
  ])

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
      actionContext={progressViewerHeader.actionContext}
      actionContextName={progressViewerHeader.actionContextName}
      status={progressViewerHeader.status}
      statusHumanReadable={progressViewerHeader.statusHumanReadable}
      statusReasonHumanReadable={progressViewerHeader.statusReasonHumanReadable}
      startedAt={progressViewerHeader.startedAt}
      triggeredBy={progressViewerHeader.triggeredBy}
      triggerComment={progressViewerHeader.triggerComment}
      successCounter={progressViewerHeader.successCounter}
      failedCounter={progressViewerHeader.failedCounter}
      moduleSubDescription={moduleSubDescriptions}
      isLoading={progressViewerHeader.isLoading}
      showModuleSubDescription={progressViewerHeader.showModuleSubDescription}
      retryOf={progressViewerHeader.retryOf}
      retryAction={progressViewerHeader.retryAction}
    />
  )
}

export { buildModuleSubDescription, getModuleIcon, ProgressViewerHeader }
