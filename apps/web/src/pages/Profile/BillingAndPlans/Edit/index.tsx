import React, { useState, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmButton, GridButtons, LinkButton } from './styled'
import { Text, Label, Container, Alert, Input } from 'src/components/Forms'
import { useUser } from 'src/services/hooks/user/user'

export interface CloudProviderOptions {
  label: string
  value: string
}

const Edit = () => {
  const { formState, control, setValue } = useForm()
  const { user } = useUser()
  const [formError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      setValue(
        'subscription_plan',
        user.subscription_plans.find(
          (plan) => plan.provider_plan_id === user?.current_billing_plan
        )?.human_readable
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.current_billing_plan])

  return (
    <Container noTopMargin>
      {formError && <Alert type="error" alertDescription={formError} />}

      <form>
        <Text
          title="Subscription plan"
          subTitle={`Find the perfect plan by reviewing the features and options available on our pricing page`}
        />
        <Label value="Select a plan" />

        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Input
              type="text"
              inputref={ref}
              placeholder="Select..."
              error={formState.errors?.subscription_plan}
              readOnly
              {...controllerProps}
            />
          )}
          key="subscription_plan"
          name="subscription_plan"
          rules={{ required: true }}
        />

        <GridButtons>
          <ConfirmButton>
            <LinkButton>MANAGE YOUR PLAN</LinkButton>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default Edit
