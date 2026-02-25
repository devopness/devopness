import { useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@tanstack/react-router'
import { DEVOPNESS_API_RESPONSES } from 'src/constants/responses'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { usePrevious } from 'src/hooks/usePrevious'
import { BannerUpgradePlanContent as BannerUpgradePlan } from 'src/router/templates/BannerUpgradePlan'
import { useAction } from 'src/services/hooks/action'
import { joinPaths } from 'src/utils/joinPaths'
import {
  ProgressViewerHeader,
  ProgressViewerTable,
} from 'src/utils/ProgressViewerUtils'
import { isDefined } from 'src/utils/type-guards'

/** Lists all action status that should stop action data polling */
const ACTION_FINISHED_STATUSES = [
  SdkModels.ActionStatus.Failed,
  SdkModels.ActionStatus.Completed,
  SdkModels.ActionStatus.Skipped,
]

type ActionViewerContentProps = {
  action: ReturnType<typeof useAction>['data']
}

function ActionViewerContent({ action }: ActionViewerContentProps) {
  const isActionFailed = action?.status === SdkModels.ActionStatus.Failed
  const isInsufficientCreditsFail =
    isActionFailed &&
    action.status_reason_code === 'FAILED_INSUFFICIENT_CREDITS'

  if (isInsufficientCreditsFail) {
    return (
      <BannerUpgradePlan
        title="Insufficient credits to run this action"
        error="This action could not be executed as there was not enough credits on the project owner account at the moment this action was created."
        solution={`
          Upgrade the subscription plan of the account
          who owns this project to run more actions
          and enable many exciting features that will
          increase your team's productivity.
        `}
        buttonProps={{
          label: 'go to billing',
          url: joinPaths([
            '/',
            'profile',
            'billing',
          ]),
        }}
      />
    )
  }

  return <ProgressViewerTable action={action} />
}

/**
 * Polling interval in milliseconds to fetch action data
 */
const POLLING_INTERVAL_IN_MS = 10000

/**
 * Polling data is disabled when swr.options.refreshInterval is 0
 *
 * @see {@link https://swr.vercel.app/docs/api#options}
 * @see {@link https://swr.vercel.app/docs/revalidation#revalidate-on-interval}
 */
const DISABLE_POLLING = 0

/**
 * On virtual-host:deploy status change to 'completed'
 * the user will be navigated to the virtual host domain
 */
function useRedirectToVirtualHostLandingPage(
  action: ReturnType<typeof useAction>['data']
) {
  const previousActionStatus = usePrevious(action?.status)
  const isVirtualHostDeploy =
    isDefined(action) &&
    action.resource.type === 'virtual-host' &&
    action.type === 'deploy'

  const hasStatusChangedToCompleted =
    isDefined(action) &&
    isDefined(previousActionStatus) &&
    previousActionStatus !== 'completed' &&
    action.status === 'completed'

  const hasApplication =
    isDefined(action?.resource.data) &&
    'application' in action.resource.data &&
    isDefined(action.resource.data.application)

  if (
    isVirtualHostDeploy &&
    hasStatusChangedToCompleted &&
    !hasApplication &&
    isDefined(action.resource.data)
  ) {
    window.location.assign(`http://${action.resource.data.name}`)
  }
}

function ActionDetails() {
  const { actionId } = useParams({
    from: '/actions/$actionId/',
  })

  const [
    shouldPollData,
    setShouldPollData,
  ] = useState(true)
  const {
    data: action,
    error,
    isLoading,
  } = useBreadcrumbState(
    useAction(actionId, {
      /** Polling data options */
      refreshInterval: shouldPollData
        ? POLLING_INTERVAL_IN_MS
        : DISABLE_POLLING,
      refreshWhenHidden: shouldPollData,

      /** Disable revalidation when polling is disabled */
      revalidateIfStale: shouldPollData,
      revalidateOnFocus: shouldPollData,
      revalidateOnReconnect: shouldPollData,

      /** Disable retries on known error responses handled in the UI */
      shouldRetryOnError: ({ status }) =>
        status !==
        DEVOPNESS_API_RESPONSES.ERROR_SUBSCRIPTION_PLAN_LIMIT_REACHED,

      /** Override default onError handler */
      onError: () => {},
    })
  )

  const isActionFinished =
    isDefined(action) && ACTION_FINISHED_STATUSES.includes(action.status)

  const isProjectLimitExceeded =
    error?.status ===
    DEVOPNESS_API_RESPONSES.ERROR_SUBSCRIPTION_PLAN_LIMIT_REACHED

  if (shouldPollData && (isActionFinished || isProjectLimitExceeded)) {
    setShouldPollData(false)
  }

  useRedirectToVirtualHostLandingPage(action)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <ProgressViewerHeader
        action={action}
        isLoading={isLoading}
      />
      <ActionViewerContent action={action} />
    </div>
  )
}

export { ActionDetails }
