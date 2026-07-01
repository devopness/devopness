import React, { useEffect, useMemo } from 'react'
import { Button, Skeleton, Tooltip } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import Text from 'src/app/_components/Text'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { useNotifications } from 'src/hooks/notification'
import usePagination from 'src/hooks/usePagination'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserEnvironments } from 'src/services/hooks/user/userEnvironments'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

import { BillingMobileCards } from './BillingMobileCards'
import { TruncatedUsageLinkText } from './BillingUsageText'
import {
  BarContainer,
  BarSegment,
  Container,
  LegendColor,
  LegendContainer,
  LegendItem,
  LegendLabel,
  LoadingPanel,
  UsageActionBlock,
  UsageActionButtonSlot,
  UsageBillingStack,
  UsageCallout,
  UsageCalloutBody,
  UsageCalloutTitle,
  UsageHero,
  UsageHeroBalanceLabel,
  UsageHeroBalanceValue,
  UsageHeroPanel,
  UsageHeroPlanBlock,
  UsageHeroPlanValue,
  UsageHeroUsage,
  UsageProgressBlock,
  UsageSection,
  UsageSummaryLine,
  UsageSummaryValue,
} from './styled'

interface CloudProviderOptions {
  label: string
  value: string
}

/** The percentage that defines "the user is low on credits" */
export const CREDITS_LOW_THRESHOLD_PERCENTAGE = 20

const DAY_DURATION_IN_MS = 24 * 60 * 60 * 1000

const formatDaysUntilReset = (targetDateTime: string) => {
  const targetDate = new Date(targetDateTime)
  const today = new Date()

  // Compare dates at UTC midnight so the result stays stable across timezones.
  const targetUtcMidnight = Date.UTC(
    targetDate.getUTCFullYear(),
    targetDate.getUTCMonth(),
    targetDate.getUTCDate()
  )
  const todayUtcMidnight = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate()
  )

  const differenceInDays = Math.round(
    (targetUtcMidnight - todayUtcMidnight) / DAY_DURATION_IN_MS
  )

  if (differenceInDays === 0) {
    return 'today'
  }

  if (differenceInDays > 0) {
    return `in ${differenceInDays} days`
  }

  return `${Math.abs(differenceInDays)} days ago`
}

function BillingSummaryLoading() {
  return (
    <LoadingPanel>
      <UsageSection>
        <UsageHero>
          <UsageHeroPanel>
            <Skeleton
              width={96}
              height={18}
              borderRadius={4}
            />
            <Skeleton
              width={64}
              height={56}
              borderRadius={4}
            />
            <Skeleton
              width={120}
              height={18}
              borderRadius={4}
            />
          </UsageHeroPanel>
          <UsageHeroUsage>
            <UsageHeroPlanBlock>
              <Skeleton
                width={180}
                height={24}
                borderRadius={4}
              />
              <Skeleton
                width={220}
                height={16}
                borderRadius={4}
              />
            </UsageHeroPlanBlock>
          </UsageHeroUsage>
        </UsageHero>
        <UsageBillingStack>
          <UsageProgressBlock>
            <div style={{ width: '70%' }}>
              <Skeleton
                width={220}
                height={18}
                borderRadius={4}
              />
            </div>
            <Skeleton
              width={320}
              height={12}
              borderRadius={9999}
            />
            <div
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <Skeleton
                width={76}
                height={18}
                borderRadius={4}
              />
              <Skeleton
                width={96}
                height={18}
                borderRadius={4}
              />
            </div>
          </UsageProgressBlock>
          <UsageCallout>
            <UsageCalloutTitle>
              <div style={{ width: '48%' }}>
                <Skeleton
                  width={180}
                  height={18}
                  borderRadius={4}
                />
              </div>
            </UsageCalloutTitle>
            <UsageCalloutBody>
              <Skeleton
                width={320}
                height={16}
                borderRadius={4}
              />
              <div style={{ marginTop: '0.5rem' }}>
                <div style={{ width: '85%' }}>
                  <Skeleton
                    width={280}
                    height={16}
                    borderRadius={4}
                  />
                </div>
              </div>
            </UsageCalloutBody>
          </UsageCallout>
          <UsageActionBlock>
            <UsageActionButtonSlot>
              <Skeleton
                width={240}
                height={36}
                borderRadius={9999}
              />
            </UsageActionButtonSlot>
            <UsageActionButtonSlot>
              <Skeleton
                width={240}
                height={36}
                borderRadius={9999}
              />
            </UsageActionButtonSlot>
          </UsageActionBlock>
        </UsageBillingStack>
      </UsageSection>
      <div>
        <Skeleton
          width={220}
          height={20}
          borderRadius={4}
        />
        <div style={{ marginTop: '0.5rem' }}>
          <Skeleton
            width={320}
            height={280}
            borderRadius={12}
          />
        </div>
      </div>
    </LoadingPanel>
  )
}

export interface UsageProgressBarProps {
  subscription:
    | NonNullable<
        ReturnType<typeof useUserBilling>['data']
      >['active_subscription']
    | undefined
  billingManagementUrl?: string
}

export const USAGE_COLORS = {
  used: '#3b82f6', // blue.500
  low: '#f59e0b', // amber.400
  remaining: '#e5e7eb', // gray.200
}

interface BillingActionButtonsProps {
  billingActionButtonStyle: React.CSSProperties
  billingManagementUrl?: string
  hasBillingManagementUrl: boolean
  navigateToPlans: () => void
}

function BillingActionButtons({
  billingActionButtonStyle,
  billingManagementUrl,
  hasBillingManagementUrl,
  navigateToPlans,
}: BillingActionButtonsProps) {
  return (
    <>
      <UsageActionButtonSlot>
        <Button
          type="button"
          typeSize="auto"
          noMargin
          noPadding
          style={billingActionButtonStyle}
          onClick={navigateToPlans}
        >
          UPGRADE PLAN
        </Button>
      </UsageActionButtonSlot>
      <Tooltip
        title={
          hasBillingManagementUrl
            ? undefined
            : 'Use the upgrade button to select a paid plan.'
        }
        disableHoverListener={hasBillingManagementUrl}
      >
        <UsageActionButtonSlot>
          <Button
            type="button"
            typeSize="auto"
            buttonType="outlinedSecondary"
            noMargin
            noPadding
            style={billingActionButtonStyle}
            onClick={() => {
              if (!hasBillingManagementUrl || !billingManagementUrl) {
                return
              }

              window.location.assign(billingManagementUrl)
            }}
            disabled={!hasBillingManagementUrl}
          >
            MANAGE BILLING
          </Button>
        </UsageActionButtonSlot>
      </Tooltip>
    </>
  )
}

export function UsageProgressBar({
  subscription,
  billingManagementUrl,
}: UsageProgressBarProps) {
  const navigate = useNavigate()
  const hasBillingManagementUrl = isDefined(billingManagementUrl)
  const subscriptionLimit = subscription?.current_balance?.credits?.limit ?? 0
  const creditsRemaining =
    subscription?.current_balance?.credits?.remaining ?? 0
  const planName = subscription?.plan_name ?? 'Current plan'
  const currentBalance = subscription?.current_balance as
    | {
        billing_period_started_at?: string
        billing_period_ends_at?: string
      }
    | undefined
  const totalUsed = Math.max(0, subscriptionLimit - creditsRemaining)
  const creditsRemainingPercentage =
    ((creditsRemaining ?? 1) / (subscriptionLimit || 1)) * 100
  const isOutOfCredits = creditsRemaining === 0
  const isLowCredit =
    subscriptionLimit > 0 &&
    creditsRemainingPercentage <= CREDITS_LOW_THRESHOLD_PERCENTAGE

  if (!subscription || subscriptionLimit === 0) {
    return null
  }

  const billingActionButtonStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    height: '2.25rem',
    padding: '0 1rem',
    whiteSpace: 'normal' as const,
    textAlign: 'center' as const,
    lineHeight: 1,
  }

  const usedPercentage = (totalUsed / subscriptionLimit) * 100
  const usedPercentageLabel = `${
    Number.isInteger(usedPercentage)
      ? usedPercentage.toFixed(0)
      : usedPercentage.toFixed(1)
  }%`
  const usageSummaryLabel = `${totalUsed.toLocaleString()} / ${subscriptionLimit.toLocaleString()} (${usedPercentageLabel}) of credits used`
  const billingResetLabel = currentBalance?.billing_period_ends_at
    ? `Resets on ${formatDateTime(
        currentBalance.billing_period_ends_at,
        'MMM D, YYYY'
      )} (${formatDaysUntilReset(currentBalance.billing_period_ends_at)})`
    : 'Resets on N/A'
  const navigateToPlans = () => {
    navigate({ to: '/profile/billing/plans' })
  }
  return (
    <UsageSection>
      <UsageHero>
        <UsageHeroPanel>
          <UsageHeroBalanceValue $tone={isLowCredit ? 'critical' : 'good'}>
            {creditsRemaining.toLocaleString()}
          </UsageHeroBalanceValue>
          <UsageHeroBalanceLabel>credits remaining</UsageHeroBalanceLabel>
        </UsageHeroPanel>
        <UsageHeroUsage>
          <UsageHeroPlanBlock>
            <UsageHeroPlanValue>{planName}</UsageHeroPlanValue>
            <UsageSummaryValue>{billingResetLabel}</UsageSummaryValue>
          </UsageHeroPlanBlock>
        </UsageHeroUsage>
      </UsageHero>
      <UsageBillingStack>
        <UsageProgressBlock>
          <UsageSummaryLine>{usageSummaryLabel}</UsageSummaryLine>
          <BarContainer>
            <BarSegment
              $width={creditsRemainingPercentage}
              $color={isLowCredit ? USAGE_COLORS.low : USAGE_COLORS.used}
              data-testid="usage-segment-remaining"
            />
          </BarContainer>
          <LegendContainer>
            {!isOutOfCredits && (
              <LegendItem>
                <LegendColor
                  $color={isLowCredit ? USAGE_COLORS.low : USAGE_COLORS.used}
                />
                <LegendLabel>Remaining</LegendLabel>
              </LegendItem>
            )}
            <LegendItem>
              <LegendColor $color={USAGE_COLORS.remaining} />
              <LegendLabel>Used</LegendLabel>
            </LegendItem>
          </LegendContainer>
        </UsageProgressBlock>
        {isLowCredit && (
          <UsageCallout $tone={isOutOfCredits ? 'critical' : 'warning'}>
            <UsageCalloutTitle $tone={isOutOfCredits ? 'critical' : 'warning'}>
              {isOutOfCredits
                ? "You're out of credits"
                : 'You are running low on credits'}
            </UsageCalloutTitle>
            <UsageCalloutBody $tone={isOutOfCredits ? 'critical' : 'warning'}>
              {isOutOfCredits
                ? 'Upgrade now to restore usage and keep your actions running.'
                : 'Upgrade now to keep your actions running without interruption.'}
            </UsageCalloutBody>
          </UsageCallout>
        )}
        <UsageActionBlock>
          <BillingActionButtons
            billingActionButtonStyle={billingActionButtonStyle}
            billingManagementUrl={billingManagementUrl}
            hasBillingManagementUrl={hasBillingManagementUrl}
            navigateToPlans={navigateToPlans}
          />
        </UsageActionBlock>
      </UsageBillingStack>
    </UsageSection>
  )
}

interface BillingUsageRow {
  id: number | string | undefined
  projectHref: string
  projectName: string
  environmentName: string
  name: React.ReactNode
  used_credits: number | string | React.ReactNode
  project: React.ReactNode
  viewDetailsHref: string
}

export function CreditUsageTable({
  data,
  isLoading,
  pageCount,
  pagination,
}: {
  data: ReturnType<typeof useUserEnvironments>['data']
  isLoading: boolean
  pageCount: number
  pagination: ReturnType<typeof usePagination>['pagination']
}) {
  const isMobile = useMediaQuery('(max-width:600px)')
  const tableData = useMemo(
    () =>
      data?.map(({ id, name, used_credits, project }) => {
        const projectUrl = `/projects/${project?.id}`
        const environmentUrl = `${projectUrl}/environments/${id}`

        return {
          id,
          projectHref: projectUrl,
          projectName: project?.name ?? '',
          environmentName: name,
          name: (
            <TruncatedUsageLinkText
              text={name}
              to={environmentUrl}
            />
          ),
          used_credits: used_credits,
          project: (
            <TruncatedUsageLinkText
              text={project?.name ?? ''}
              to={projectUrl}
            />
          ),
          viewDetailsHref: environmentUrl,
        } satisfies BillingUsageRow
      }) ?? [],
    [
      data,
    ]
  )

  if (isMobile) {
    return (
      <BillingMobileCards
        tableData={tableData}
        isLoading={isLoading}
        emptyTableMessage="No environment credit usage is available yet."
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData}
      tableProps={{
        headerMaxWidth: '180px',
        cellMaxWidth: '30ch',
      }}
      schema={[
        {
          name: 'project',
          header: 'Project',
        },
        {
          name: 'name',
          header: 'Environment',
        },
        {
          name: 'used_credits',
          header: 'Used credits',
        },
      ]}
      navigateCallback={() => {}}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      emptyTableMessage="No environment credit usage is available yet."
    />
  )
}

function BillingAndPlansSummary() {
  // Read search params once on mount — reactivity is not needed here because
  // the subscription_action query param is set by the payment provider redirect
  // and does not change while the component is mounted.
  const urlSearchParams = new URLSearchParams(window.location.search)
  // Polling with refreshInterval in useUserBilling keeps billing data up-to-date after subscription changes.
  // This is important because backend updates may take a few seconds to reflect, so polling ensures the UI
  // shows the latest subscription info without the user having to refresh the page.
  const { data: userBilling, isLoading: isLoadingSubscription } =
    useUserBilling({
      refreshInterval: 5000,
    })
  const { notifySuccess } = useNotifications()

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    pageCount,
    data: environments,
    isLoading: isLoadingEnvironments,
  } = useUserEnvironments(
    {
      userId: userBilling?.active_subscription?.user_id?.toString(),
      subscriptionId: int(userBilling?.active_subscription?.id),
      perPage: 10,
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )

  const { data: userUrls } = useUserUrls({
    shouldFetch: true,
  })

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'confirm') {
      notifySuccess('Congratulations! Your subscription plan is now active.')
    }
  }, [])

  if (isLoadingSubscription) {
    return (
      <Container>
        <BillingSummaryLoading />
      </Container>
    )
  }

  return (
    <Container>
      <UsageProgressBar
        subscription={userBilling?.active_subscription}
        billingManagementUrl={userUrls?.billing_management_url}
      />
      <div style={{ margin: '0 0 1rem' }}>
        <Text
          title="Usage by environment"
          subTitle={
            <>Where your subscription credits are currently being used.</>
          }
        />
      </div>
      <CreditUsageTable
        data={environments}
        isLoading={isLoadingEnvironments}
        pageCount={pageCount}
        pagination={pagination}
      />
    </Container>
  )
}

export { BillingAndPlansSummary }
export type { CloudProviderOptions }
