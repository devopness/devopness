import React, { useEffect } from 'react'

import type { RouteComponentProps } from '@reach/router'

import {
  ConfirmButton,
  FieldWrapper,
  GridButtons,
  Italic,
  LinkButton,
  MultipleFieldWrapper,
} from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import { ContentLoading } from 'src/components/Button/styled'
import { Text, Container, Input, Alert } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import type { HistoryLocationProps } from 'src/hooks/useLocation'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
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

function Edit(props: BillingAndPlansEditProps) {
  const urlSearchParams = new URLSearchParams(location.search)
  const { data: userBilling, isLoading: isLoadingSubscription } =
    useUserBilling()
  const activeSubscription = userBilling?.active_subscription
  const { userUrls, isLoading: isLoadingUserUrls } = useUserUrls()
  const { notifySuccess } = useNotifications()
  const failedOperation = !!props.location?.state?.failed_operation

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'confirm') {
      notifySuccess('Congratulations! Your subscription plan is now active.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (urlSearchParams.get('subscription_action') === 'manage' && userUrls) {
      window.location.href = userUrls.billing_management_url
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    userUrls,
  ])

  if (isLoadingUserUrls || isLoadingSubscription) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <form>
        {failedOperation && (
          <Alert
            type="error"
            alertDescription={
              <>
                <Italic>
                  {parsePreviousTitle(
                    props.location?.state?.previous_title ?? 'Operation'
                  )}
                </Italic>
                could not be completed. Insufficient credits or feature
                unavailable in the current plan. Project owner can enable this
                feature by upgrading the plan.
              </>
            }
          />
        )}
        <Text
          title="Subscription plan"
          subTitle={`Find the perfect plan by reviewing the features and options available on our <a href="${process.env.DEVOPNESS_URL_SITE}/pricing" target="_blank">pricing page</a>`}
        />
        <MultipleFieldWrapper>
          <FieldWrapper size={48}>
            <Input
              label={{ value: 'Your plan name' }}
              value={activeSubscription?.plan_name}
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
              value={activeSubscription?.current_balance?.credits?.limit}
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
              value={activeSubscription?.current_balance?.credits?.remaining}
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
                activeSubscription?.current_balance?.billing_period_ends_at ??
                  ''
              )}
              name="subscription_plan"
              placeholder="Select..."
              key="subscription_plan"
              type="text"
              readOnly
            />
          </FieldWrapper>
        </MultipleFieldWrapper>
        <GridButtons>
          <ConfirmButton>
            <LinkButton href={`${userUrls?.billing_management_url}`}>
              {urlSearchParams.get('subscription_action') === 'manage' && (
                <ContentLoading
                  data-testid="loading"
                  revertOrientation={false}
                >
                  <CircleBubble
                    color={getColor('white')}
                    size={2}
                  />
                </ContentLoading>
              )}
              MANAGE YOUR PLAN
            </LinkButton>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export type { CloudProviderOptions, BillingAndPlansEditProps }
export default Edit
