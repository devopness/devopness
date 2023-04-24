import React, { useState, useEffect } from 'react'

import { ConfirmButton, GridButtons, LinkButton } from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import { ContentLoading } from 'src/components/Button/styled'
import { Text, Label, Container, Input, Alert } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useUser } from 'src/services/hooks/user/user'
import { useUserUrls } from 'src/services/hooks/user/userUrls'

export interface CloudProviderOptions {
  label: string
  value: string
}

const Edit = () => {
  const urlSearchParams = new URLSearchParams(location.search)
  const { user, isLoading: isLoadingUser } = useUser()
  const { userUrls, isLoading: isLoadingUserUrls } = useUserUrls()
  const { notifySuccess } = useNotifications()
  const [subscriptionPlan, setSubscriptionPlan] = useState<String>()
  const failedOperation = urlSearchParams.get('failed_operation')

  useEffect(() => {
    if (!isLoadingUser && user) {
      setSubscriptionPlan(
        user.active_subscription?.plan_name ??
          'Devopness Free - 50 monthly action credits'
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.active_subscription])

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

  if (isLoadingUserUrls || isLoadingUser) {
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
        <Label value="Your current plan" />

        <Input
          value={subscriptionPlan as string}
          name="subscription_plan"
          placeholder="Select..."
          key="subscription_plan"
          type="text"
          readOnly
        />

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
