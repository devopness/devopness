import React, { useEffect, useMemo } from 'react'
import type { Column } from 'react-table'

import type { NavigateFn, RouteComponentProps } from '@reach/router'
import path from 'path'

import { FieldWrapper, Italic, MultipleFieldWrapper } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Input, Alert } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Table from 'src/components/Table'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import type { HistoryLocationProps } from 'src/hooks/useLocation'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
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

function SubcriptionDetails({
  showError,
  previousPageTitle,
  subscription,
}: SubscriptionDetailsProps) {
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
        title="Current monthly subscription activity"
        subTitle={`Review your current subscription plan and track your credit usage of the current cycle to ensure it meets your needs. Explore plan options on our <a href="${process.env.DEVOPNESS_URL_SITE}/pricing" target="_blank">pricing page</a>, and easily manage your subscription by clicking 'MANAGE YOUR PLAN'.`}
      />
      <MultipleFieldWrapper>
        <FieldWrapper size={48}>
          <Input
            label={{ value: 'Your plan name' }}
            value={subscription?.plan_name}
            name="plan_name"
            placeholder="Select..."
            key="plan_name"
            type="text"
            readOnly
          />
        </FieldWrapper>
        <FieldWrapper size={48}>
          <Input
            label={{ value: 'Plan credit limit' }}
            value={subscription?.current_balance?.credits?.limit}
            name="subscription_plan"
            placeholder="Select..."
            key="subscription_plan"
            type="text"
            readOnly
          />
        </FieldWrapper>
      </MultipleFieldWrapper>
      <MultipleFieldWrapper>
        <FieldWrapper size={48}>
          <Input
            label={{ value: 'Your remaining credits' }}
            value={subscription?.current_balance?.credits?.remaining}
            name="subscription_plan"
            placeholder="Select..."
            key="subscription_plan"
            type="text"
            readOnly
          />
        </FieldWrapper>
        <FieldWrapper size={48}>
          <Input
            label={{
              value: 'Expiration date',
              help: true,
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
        </FieldWrapper>
      </MultipleFieldWrapper>
    </form>
  )
}

/**
 * TODO: remove this type when SDK getUserBilling includes project type
 */
type Project = {
  project: { id: number; name: string }
}

type CreditUsageRowData = Pick<
  NonNullable<
    ReturnType<typeof useUserBilling>['data']
  >['environments'][number],
  'id' | 'name' | 'used_credits'
> &
  Project & { actions: unknown }

interface CreditUsageTableProps {
  data: // TODO: update this type when SDK getUserBilling includes project type
  | Array<
        NonNullable<
          ReturnType<typeof useUserBilling>['data']
        >['environments'][number] &
          Project
      >
    | undefined
  navigate: NavigateFn | undefined
}

function CreditUsageTable({
  data,
  navigate: navigateFromProps,
}: CreditUsageTableProps) {
  const navigate = navigateFromProps ?? (() => {})
  const tableData =
    data?.map(({ id, name, used_credits, project }) => ({
      id,
      name,
      used_credits,
      project,
      actions: {},
    })) ?? []

  const columns = useMemo<Column<CreditUsageRowData>[]>(
    () => [
      {
        accessor: 'project',
        Header: 'project',
        Cell: (data) => <>{data.row.original.project.name}</>,
      },
      {
        accessor: 'name',
        Header: 'environment',
        Cell: (data) => <>{data.row.original.name}</>,
      },
      {
        accessor: 'used_credits',
        Header: 'used credits',
        Cell: (data) => <>{data.row.original.used_credits}</>,
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data) => (
          <ActionsContainer key={data.row.id}>
            <Button
              type="button"
              typeSize="medium"
              buttonType={ButtonType.OutlinedSecondary}
              onClick={() =>
                navigate(
                  path.join(
                    '/',
                    'projects',
                    String(data.row.original.project.id),
                    'environments',
                    String(data.row.original.id),
                    'actions'
                  )
                )
              }
              // TODO: enable this button when the environment actions page is implemented
              disabled={true}
            >
              actions
            </Button>
          </ActionsContainer>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      data,
    ]
  )

  return (
    <Table<CreditUsageRowData>
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightApplications')}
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
      <SubcriptionDetails
        subscription={userBilling?.active_subscription}
        showError={failedOperation}
        previousPageTitle={parsePreviousTitle(
          props.location?.state?.previous_title ?? 'Operation'
        )}
      />
      <CreditUsageTable
        // TODO: remove type override when SDK getUserBilling includes project
        data={
          userBilling?.environments as Parameters<
            typeof CreditUsageTable
          >[0]['data']
        }
        navigate={props.navigate}
      />
    </Container>
  )
}

export type { CloudProviderOptions, BillingAndPlansEditProps }
export { BillingAndPlansSummary }
