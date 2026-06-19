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
  UsageCallout,
  UsageCalloutBody,
  UsageCalloutTitle,
  UsageHero,
  UsageHeroActionButtonSlot,
  UsageHeroActions,
  UsageHeroBalanceLabel,
  UsageHeroBalanceValue,
  UsageHeroPanel,
  UsageHeroPlanBlock,
  UsageHeroPlanValue,
  UsageHeroUsage,
  UsageMobileActions,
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

function BillingSummaryLoading() {
  return (
    <LoadingPanel>
      <UsageSection>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 16rem) minmax(0, 1fr)',
            gap: '1rem 1.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <Skeleton
              width={96}
              height={18}
              borderRadius={4}
            />
            <div style={{ marginTop: '0.5rem' }}>
              <Skeleton
                width={120}
                height={56}
                borderRadius={4}
              />
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) auto',
                gap: '1rem 1.5rem',
              }}
            >
              <div>
                <Skeleton
                  width={160}
                  height={24}
                  borderRadius={4}
                />
                <div style={{ marginTop: '0.5rem' }}>
                  <Skeleton
                    width={180}
                    height={16}
                    borderRadius={4}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Skeleton
                  width={200}
                  height={44}
                  borderRadius={8}
                />
                <Skeleton
                  width={200}
                  height={44}
                  borderRadius={8}
                />
              </div>
            </div>
          </div>
        </div>
        <Skeleton
          width={320}
          height={22}
          borderRadius={9999}
        />
        <Skeleton
          width={320}
          height={12}
          borderRadius={9999}
        />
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
      <UsageHeroActionButtonSlot>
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
      </UsageHeroActionButtonSlot>
      <Tooltip
        title={
          hasBillingManagementUrl
            ? undefined
            : 'Use the upgrade button to select a paid plan.'
        }
        disableHoverListener={hasBillingManagementUrl}
      >
        <UsageHeroActionButtonSlot>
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
        </UsageHeroActionButtonSlot>
      </Tooltip>
    </>
  )
}

export function UsageProgressBar({
  subscription,
  billingManagementUrl,
}: UsageProgressBarProps) {
  const navigate = useNavigate()
  const isMobile = useMediaQuery('(max-width:768px)')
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
  const isLowCredit =
    subscriptionLimit > 0 &&
    creditsRemainingPercentage <= CREDITS_LOW_THRESHOLD_PERCENTAGE

  if (!subscription || subscriptionLimit === 0) {
    return null
  }

  const billingActionButtonStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    height: isMobile ? '2rem' : '2.25rem',
    padding: isMobile ? '0 0.75rem' : '0 0.875rem',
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
  const billingPeriodLabel =
    currentBalance?.billing_period_started_at &&
    currentBalance?.billing_period_ends_at
      ? `${formatDateTime(
          currentBalance.billing_period_started_at,
          'MMM D, YYYY'
        )} - ${formatDateTime(
          currentBalance.billing_period_ends_at,
          'MMM D, YYYY'
        )}`
      : currentBalance?.billing_period_ends_at
        ? formatDateTime(currentBalance.billing_period_ends_at, 'MMMM DD, YYYY')
        : 'N/A'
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
            <UsageSummaryValue>{billingPeriodLabel}</UsageSummaryValue>
          </UsageHeroPlanBlock>
          <UsageHeroActions>
            <BillingActionButtons
              billingActionButtonStyle={billingActionButtonStyle}
              billingManagementUrl={billingManagementUrl}
              hasBillingManagementUrl={hasBillingManagementUrl}
              navigateToPlans={navigateToPlans}
            />
          </UsageHeroActions>
        </UsageHeroUsage>
      </UsageHero>
      <UsageProgressBlock>
        <UsageSummaryLine>{usageSummaryLabel}</UsageSummaryLine>
        <BarContainer>
          <BarSegment
            $width={usedPercentage}
            $color={USAGE_COLORS.used}
            data-testid="usage-segment-used"
          />
        </BarContainer>
        <LegendContainer>
          <LegendItem>
            <LegendColor $color={USAGE_COLORS.used} />
            <LegendLabel>Used</LegendLabel>
          </LegendItem>
          <LegendItem>
            <LegendColor $color={USAGE_COLORS.remaining} />
            <LegendLabel>Remaining</LegendLabel>
          </LegendItem>
        </LegendContainer>
      </UsageProgressBlock>
      <UsageMobileActions>
        <BillingActionButtons
          billingActionButtonStyle={billingActionButtonStyle}
          billingManagementUrl={billingManagementUrl}
          hasBillingManagementUrl={hasBillingManagementUrl}
          navigateToPlans={navigateToPlans}
        />
      </UsageMobileActions>
      {isLowCredit && (
        <UsageCallout>
          <UsageCalloutTitle>You are running low on credits</UsageCalloutTitle>
          <UsageCalloutBody>
            Upgrade now to avoid interruptions before your next billing cycle
            reset.
          </UsageCalloutBody>
          <div>
            <Button
              type="button"
              typeSize="auto"
              noMargin
              noPadding
              onClick={() => {
                navigate({ to: '/profile/billing/plans' })
              }}
            >
              UPGRADE PLAN
            </Button>
          </div>
        </UsageCallout>
      )}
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
