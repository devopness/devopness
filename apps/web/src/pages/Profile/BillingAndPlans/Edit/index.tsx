import React, { useEffect } from 'react'

import moment from 'moment'

import {
  ConfirmButton,
  FieldWrapper,
  GridButtons,
  LinkButton,
  MultipleFieldWrapper,
} from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import { ContentLoading } from 'src/components/Button/styled'
import { Text, Container, Input, Alert } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserUrls } from 'src/services/hooks/user/userUrls'

export interface CloudProviderOptions {
  label: string
  value: string
}

const Edit = () => {
  const urlSearchParams = new URLSearchParams(location.search)
  const { data: userBilling, isLoading: isLoadingSubscription } =
    useUserBilling()
  const activeSubscription = userBilling?.active_subscription
  const { userUrls, isLoading: isLoadingUserUrls } = useUserUrls()
  const { notifySuccess } = useNotifications()
  const dateFormatter = (date: string) =>
    moment(date).format('MMMM DD, YYYY, HH:mm:ss')
  const failedOperation = urlSearchParams.get('failed_operation')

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
  }, [userUrls])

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
        {failedOperation !== null && (
          <Alert
            type="error"
            alertDescription={`It wasn't possible to ${failedOperation} due to insufficient credits. Upgrade your plan or wait until the next cycle to get more credits!`}
          />
        )}
        <Text
          title="Subscription plan"
          subTitle={`Find the perfect plan by reviewing the features and options available on our <a href="${process.env.SITE_URL}/pricing" target="_blank">pricing page</a>`}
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
              value={activeSubscription?.balances?.at(0)?.credits?.limit}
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
              value={activeSubscription?.balances?.at(0)?.credits?.remaining}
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
              value={dateFormatter(
                activeSubscription?.balances?.at(0)?.billing_period_ends_at ??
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
                <ContentLoading data-testid="loading" revertOrientation={false}>
                  <CircleBubble color={getColor('white')} size={2} />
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

export default Edit
