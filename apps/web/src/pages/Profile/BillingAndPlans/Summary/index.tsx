import React, { useEffect, useMemo } from 'react'

import { Button, Alert, Input } from '@devopness/ui-react'
import type { RouteComponentProps } from '@reach/router'
import path from 'path'

import { FieldWrapper, Italic, MultipleFieldWrapper } from './styled'
import { Text, Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import type { HistoryLocationProps } from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserEnvironments } from 'src/services/hooks/user/userEnvironments'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { formatDateTime } from 'src/utils/timeFormatters'

interface CloudProviderOptions {
  label: string
  value: string
}

type BillingAndPlansEditProps = Omit<RouteComponentProps, 'location'> & {
  location?: HistoryLocationProps & { state?: { failed_operation?: boolean } }
}

function parsePreviousTitle(title: string) {
  return title.replaceAll('- Devopness', '').trim()
}

interface SubscriptionDetailsProps {
  subscription:
    | NonNullable<
        ReturnType<typeof useUserBilling>['data']
      >['active_subscription']
    | undefined
  showError: boolean
  previousPageTitle: string
}

/** The percentage that defines "the user is low on credits" */
const CREDITS_LOW_THRESHOLD_PERCENTAGE = 20

function SubscriptionDetails({
  showError,
  previousPageTitle,
  subscription,
}: SubscriptionDetailsProps) {
  const subscriptionLimit = subscription?.current_balance?.credits?.limit
  const creditsRemaining = subscription?.current_balance?.credits?.remaining
  const creditsRemainingPercentage =
    ((creditsRemaining ?? 1) / (subscriptionLimit ?? 1)) * 100

  const hasCreditsRemaining = creditsRemaining !== 0

  const siteBaseUrl = new URL(process.env.DEVOPNESS_URL_SITE)
  const pricingPageHref = new URL(
    path.join(siteBaseUrl.pathname, 'pricing'),
    siteBaseUrl.origin
  ).href

  return (
    <form>
      {showError && (
        <Alert
          type="error"
          alertDescription={
            <>
              <Italic>{previousPageTitle}</Italic>
              could not be completed. Insufficient credits or feature
              unavailable in the current plan. Project owner can enable this
              feature by upgrading the plan.
            </>
          }
        />
      )}
      <Text
        title="Subscription Activity"
        subTitle={
          <>
            Review your current subscription plan and credit usage. Explore plan
            options on our{' '}
            <NavigationLink
              isExternalUrl
              to={pricingPageHref}
              style={{
                display: 'inline',
                marginRight: 0,
              }}
            >
              pricing page
            </NavigationLink>
            .
          </>
        }
      />
      <Input
        labelProps={{
          value: 'Your plan name',
        }}
        value={subscription?.plan_name}
        name="plan_name"
        placeholder="Select..."
        key="plan_name"
        type="text"
        readOnly
      />
      <MultipleFieldWrapper>
        <FieldWrapper size={48}>
          <Input
            labelProps={{
              value: 'Plan credit limit',
            }}
            value={subscriptionLimit}
            name="subscription_plan"
            placeholder="Select..."
            key="subscription_plan"
            type="text"
            readOnly
          />
        </FieldWrapper>
        <FieldWrapper size={48}>
          <Input
            labelProps={{
              value: 'Your remaining credits',
            }}
            value={creditsRemaining}
            name="subscription_plan"
            placeholder="Select..."
            key="subscription_plan"
            type="text"
            readOnly
            inputProps={{
              style: {
                borderColor: getColor(
                  creditsRemainingPercentage > CREDITS_LOW_THRESHOLD_PERCENTAGE
                    ? 'green.300'
                    : hasCreditsRemaining
                      ? 'amber.200'
                      : 'red.300'
                ),
                backgroundColor: getColor(
                  creditsRemainingPercentage > CREDITS_LOW_THRESHOLD_PERCENTAGE
                    ? 'green.150'
                    : hasCreditsRemaining
                      ? 'amber.100'
                      : 'red.200'
                ),
              },
            }}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>
      <Input
        labelProps={{
          value: 'Expiration date',
          helpValue:
            'The date when your subscription cycle ends and your credits will be renewed according to your active subscription plan limits.',
        }}
        value={formatDateTime(
          subscription?.current_balance?.billing_period_ends_at ?? ''
        )}
        name="subscription_plan"
        placeholder="Select..."
        key="subscription_plan"
        type="text"
        readOnly
      />
    </form>
  )
}

type CreditUsageTableProps = Partial<
  Pick<Parameters<typeof useUserEnvironments>[0], 'userId' | 'subscriptionId'>
>

function CreditUsageTable({ userId, subscriptionId }: CreditUsageTableProps) {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { pageCount, data, isLoading } = useUserEnvironments(
    {
      userId,
      subscriptionId,
      perPage: 10,
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )

  const tableData = useMemo(
    () =>
      data?.map(({ id, name, used_credits, project }) => ({
        id,
        name,
        used_credits,
        project: project?.name,
        actions: (
          <NavigationLink
            to={joinPaths([
              '/',
              'projects',
              String(project?.id) as ':projectId',
              'environments',
              String(id) as ':environmentId',
              'actions',
            ])}
            style={{
              display: 'block',
              marginRight: 'auto',
            }}
            hideUnderline
            hideUnderlineOnHover
          >
            <Button
              type="button"
              typeSize="medium"
              buttonType="outlinedSecondary"
            >
              actions
            </Button>
          </NavigationLink>
        ),
      })) ?? [],
    [
      data,
    ]
  )

  return (
    <ResourceSummaryTable
      data={tableData}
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

function BillingAndPlansSummary(props: BillingAndPlansEditProps) {
  const urlSearchParams = new URLSearchParams(location.search)
  const { data: userBilling, isLoading: isLoadingSubscription } =
    useUserBilling()
  const { notifySuccess } = useNotifications()
  const failedOperation = !!props.location?.state?.failed_operation

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'confirm') {
      notifySuccess('Congratulations! Your subscription plan is now active.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (isLoadingSubscription) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <SubscriptionDetails
        subscription={userBilling?.active_subscription}
        showError={failedOperation}
        previousPageTitle={parsePreviousTitle(
          props.location?.state?.previous_title ?? 'Operation'
        )}
      />
      <CreditUsageTable
        userId={userBilling?.active_subscription?.user_id?.toString()}
        subscriptionId={int(userBilling?.active_subscription?.id)}
      />
    </Container>
  )
}

export type { CloudProviderOptions, BillingAndPlansEditProps }
export { BillingAndPlansSummary }
