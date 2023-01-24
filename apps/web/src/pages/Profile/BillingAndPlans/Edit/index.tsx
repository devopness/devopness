import React, { useState, useEffect } from 'react'

import { ConfirmButton, GridButtons, LinkButton } from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import { ContentLoading } from 'src/components/Button/styled'
import { Text, Label, Container, Input } from 'src/components/Forms'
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

  useEffect(() => {
    if (!isLoadingUser && user) {
      setSubscriptionPlan(
        user.subscription_plans.find(
          (plan) => plan.provider_plan_id === user?.current_billing_plan
        )?.human_readable
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.current_billing_plan])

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

  // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <Text
          title="Subscription plan"
          subTitle={`Find the perfect plan by reviewing the features and options available on our <a href="${process.env.SITE_URL}/pricing" target="_blank">pricing page</a>`}
        />
        <Label value="Select a plan" />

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
