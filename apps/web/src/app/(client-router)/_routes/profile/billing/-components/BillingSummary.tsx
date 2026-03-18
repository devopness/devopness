import React, { useEffect, useMemo } from 'react'
import {
  Button,
  FormLoading as LoadingForm,
  Tooltip,
} from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import Text from 'src/app/_components/Text'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import usePagination from 'src/hooks/usePagination'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserEnvironments } from 'src/services/hooks/user/userEnvironments'
import int from 'src/utils/int'
import { QuestionIcon } from 'src/utils/QuestionIcon'
import { formatDateTime } from 'src/utils/timeFormatters'

import { BillingMobileCards } from './BillingMobileCards'
import {
  BarContainer,
  BarSegment,
  Card,
  CardLabel,
  CardValue,
  Container,
  Grid,
  LegendColor,
  LegendContainer,
  LegendItem,
  LegendLabel,
  LegendValue,
  UsageHeader,
  UsageSection,
  UsageTitle,
} from './styled'

interface CloudProviderOptions {
  label: string
  value: string
}

export interface SubscriptionDetailsProps {
  subscription:
    | NonNullable<
        ReturnType<typeof useUserBilling>['data']
      >['active_subscription']
    | undefined
}

/** The percentage that defines "the user is low on credits" */
export const CREDITS_LOW_THRESHOLD_PERCENTAGE = 20

export function SubscriptionDetails({
  subscription,
}: SubscriptionDetailsProps) {
  const subscriptionLimit = subscription?.current_balance?.credits?.limit
  const creditsRemaining = subscription?.current_balance?.credits?.remaining
  const creditsRemainingPercentage =
    ((creditsRemaining ?? 1) / (subscriptionLimit ?? 1)) * 100

  const hasCreditsRemaining = creditsRemaining !== 0

  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Text
          title="Subscription Activity"
          subTitle={
            <>Review your current subscription plan and credit usage.</>
          }
        />
      </div>
      <Grid>
        <Card>
          <CardLabel>Your plan name</CardLabel>
          <CardValue style={{ fontSize: '1.2rem' }}>
            {subscription?.plan_name || 'N/A'}
          </CardValue>
        </Card>

        <Card>
          <CardLabel>Plan credit limit</CardLabel>
          <CardValue style={{ fontSize: '1.2rem' }}>
            {subscriptionLimit ?? 'N/A'}
          </CardValue>
        </Card>

        <Card>
          <CardLabel>Your remaining credits</CardLabel>
          <CardValue style={{ fontSize: ' 1.2rem' }}>
            <span
              style={{
                color: getColor(
                  creditsRemainingPercentage > CREDITS_LOW_THRESHOLD_PERCENTAGE
                    ? 'green.600'
                    : hasCreditsRemaining
                      ? 'amber.800'
                      : 'red.500'
                ),
                backgroundColor: getColor(
                  creditsRemainingPercentage > CREDITS_LOW_THRESHOLD_PERCENTAGE
                    ? 'green.150'
                    : hasCreditsRemaining
                      ? 'amber.100'
                      : 'red.100'
                ),
                padding: '0.125rem 0.5rem',
                borderRadius: '0.25rem',
                fontWeight: 600,
                verticalAlign: 'middle',
              }}
            >
              {creditsRemaining ?? 'N/A'}
            </span>
          </CardValue>
        </Card>

        <Card>
          <CardLabel>
            Expiration date
            <Tooltip title="The date when your subscription cycle ends and your credits will be renewed according to your active subscription plan limits.">
              <QuestionIcon />
            </Tooltip>
          </CardLabel>
          <CardValue style={{ fontSize: '1.1rem', marginTop: 'auto' }}>
            {subscription?.current_balance?.billing_period_ends_at
              ? formatDateTime(
                  subscription.current_balance.billing_period_ends_at,
                  'MMMM DD, YYYY'
                )
              : 'N/A'}
          </CardValue>
        </Card>
      </Grid>
    </>
  )
}

export interface UsageProgressBarProps {
  subscription: SubscriptionDetailsProps['subscription']
}

export const USAGE_COLORS = {
  used: '#3b82f6', // blue.500
}

export function UsageProgressBar({ subscription }: UsageProgressBarProps) {
  const subscriptionLimit = subscription?.current_balance?.credits?.limit ?? 0
  const creditsRemaining =
    subscription?.current_balance?.credits?.remaining ?? 0
  const totalUsed = Math.max(0, subscriptionLimit - creditsRemaining)

  if (subscriptionLimit === 0) {
    return null
  }

  const usedPercentage = (totalUsed / subscriptionLimit) * 100

  return (
    <UsageSection>
      <UsageHeader>
        <UsageTitle>Credit usage</UsageTitle>
      </UsageHeader>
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
          <LegendLabel>Used credits</LegendLabel>
          <LegendValue>{totalUsed} credits</LegendValue>
        </LegendItem>
      </LegendContainer>
    </UsageSection>
  )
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
        const actionsUrl = `${environmentUrl}/actions`

        const wrapInLink = (content: React.ReactNode, url: string) => (
          <NavigationLink
            to={url}
            hideUnderline
            hideUnderlineOnHover
            hideExternalUrlIcon
            target="_self"
          >
            {content}
          </NavigationLink>
        )

        return {
          id,
          name: wrapInLink(name, environmentUrl),
          used_credits: used_credits,
          project: wrapInLink(project?.name, projectUrl),
          actions: (
            <NavigationLink
              to={actionsUrl}
              style={{
                display: 'block',
                marginRight: 'auto',
              }}
              hideUnderline
              hideUnderlineOnHover
              hideExternalUrlIcon
              target="_self"
            >
              <Button
                type="button"
                typeSize="medium"
                style={{ margin: 'auto' }}
              >
                actions
              </Button>
            </NavigationLink>
          ),
        }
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
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData}
      tableProps={{
        headerMaxWidth: '100px',
        cellMaxWidth: '100px',
      }}
      schema={[
        {
          name: 'project',
        },
        {
          name: 'name',
          header: 'environment',
        },
        {
          name: 'used_credits',
        },
        {
          name: 'actions',
          header: '',
        },
      ]}
      navigateCallback={() => {}}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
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

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'confirm') {
      notifySuccess('Congratulations! Your subscription plan is now active.')
    }
  }, [])

  if (isLoadingSubscription) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  return (
    <Container>
      <SubscriptionDetails subscription={userBilling?.active_subscription} />
      <UsageProgressBar subscription={userBilling?.active_subscription} />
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
