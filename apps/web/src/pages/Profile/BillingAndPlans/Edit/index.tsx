import React, { useState, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { OptionTypeBase } from 'react-select'

import { ConfirmButton, GridButtons } from './styles'
import {
  Text,
  Label,
  Select,
  Container,
  Button,
  Alert,
} from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useUser } from 'src/services/hooks/user/user'

export interface CloudProviderOptions {
  label: string
  value: string
}

interface FormProps {
  subscription_plan: OptionTypeBase
}

const Edit = () => {
  const { formState, handleSubmit, control, setError, setValue } = useForm()
  const { user, update, isUpdating, isValidating, isLoading } = useUser()
  const [formError, setFormError] = useState<string | null>(null)
  const { notifySuccess } = useNotifications()

  const plans = user
    ? user.subscription_plans.map((subscriptionPlan) => ({
        label: subscriptionPlan.plan_human_readable,
        value: subscriptionPlan.plan,
      }))
    : []

  const onSubmit = async ({ subscription_plan }: FormProps) => {
    if (user) {
      await update(
        user.id,
        {
          id: user.id,
          name: user.name,
          email: user.email,
          current_billing_plan: subscription_plan.value,
        },
        () => {
          notifySuccess('User plan changed')
        },
        (error: any) => {
          if (error?.errors) {
            const parsedError = parseApiError(error)
            setFormError(parsedError.formError.apiMessage)
            setError(...parsedError.fieldError)
          } else {
            setFormError(String(error))
          }
        }
      )
    }
  }

  useEffect(() => {
    if (user) {
      setValue(
        'subscription_plan',
        plans.find((plan) => plan.value === user?.current_billing_plan)
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.current_billing_plan])

  return (
    <Container noTopMargin>
      {formError && <Alert type="error" alertDescription={formError} />}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Change your subscription plan"
          subTitle={`For more about plans, see our <a href="https://devopness.com/pricing" target="_blank">pricing page</a>`}
        />
        <Label value="Select a plan" />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={plans}
              placeholder="Select..."
              error={formState.errors?.subscription_plan}
              isLoading={isLoading}
              defaultValue={null}
              {...controllerProps}
            />
          )}
          key="subscription_plan"
          name="subscription_plan"
          rules={{ required: true }}
        />

        <GridButtons>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={isUpdating || isValidating}
              loading={isUpdating}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default Edit
