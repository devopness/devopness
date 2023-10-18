import React, { useEffect, useMemo } from 'react'
import type { Column } from 'react-table'

import type { NavigateFn, RouteComponentProps } from '@reach/router'
import path from 'path'

import { FieldWrapper, Italic, MultipleFieldWrapper } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Input, Alert } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Table from 'src/components/Table'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import type { HistoryLocationProps } from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserEnvironment } from 'src/services/hooks/user/userEnvironment'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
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

function SubscriptionDetails({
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
      <Input
        label={{ value: 'Your plan name' }}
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
            label={{ value: 'Plan credit limit' }}
            value={subscription?.current_balance?.credits?.limit}
            name="subscription_plan"
            placeholder="Select..."
            key="subscription_plan"
            type="text"
            readOnly
          />
        </FieldWrapper>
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
      </MultipleFieldWrapper>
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
    </form>
  )
}

type CreditUsageRowData = Pick<
  NonNullable<ReturnType<typeof useUserEnvironment>['data']>['data'][number],
  'id' | 'name' | 'used_credits' | 'project'
> & { actions: unknown }

interface CreditUsageTableProps {
  data:
    | Array<
        NonNullable<
          ReturnType<typeof useUserEnvironment>['data']
        >['data'][number]
      >
    | undefined
  navigate: NavigateFn | undefined
  paginationData: Parameters<typeof TableWrapper>[0]['paginationData']
  isLoading: boolean
}

function CreditUsageTable({
  data,
  navigate: navigateFromProps,
  paginationData,
  isLoading,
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
        Cell: (data) => <>{data.row.original.project?.name}</>,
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
                    String(data.row.original.project?.id),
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
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.usage_user_credits}
      isEmpty={!data?.length}
      paginationData={paginationData}
    >
      <Table<CreditUsageRowData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

function BillingAndPlansSummary(props: BillingAndPlansEditProps) {
  const { pagination, currentPage, setPageCount } = usePagination()
  const urlSearchParams = new URLSearchParams(location.search)
  const { data: userBilling, isLoading: isLoadingSubscription } =
    useUserBilling()
  const { data: userEnvironment, isLoading: isLoadingUserEnvironment } =
    useUserEnvironment(
      {
        userId: int(userBilling?.active_subscription?.user_id),
      },
      {
        subscriptionId: int(userBilling?.active_subscription?.id),
        perPage: 10,
        page: currentPage,
      }
    )
  const { notifySuccess } = useNotifications()
  const failedOperation = !!props.location?.state?.failed_operation

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'confirm') {
      notifySuccess('Congratulations! Your subscription plan is now active.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (userEnvironment?.pageCount) {
      setPageCount(userEnvironment.pageCount)
    }
  }, [
    userEnvironment?.pageCount,
    setPageCount,
  ])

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
        navigate={props.navigate}
        isLoading={isLoadingUserEnvironment}
        data={userEnvironment?.data}
        paginationData={{
          pageCount: userEnvironment?.pageCount || 0,
          paginationProps: pagination,
        }}
      />
    </Container>
  )
}

export type { CloudProviderOptions, BillingAndPlansEditProps }
export { BillingAndPlansSummary }
