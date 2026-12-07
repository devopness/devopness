import { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import {
  Container,
  MultiStepForm,
  type StepperDataProps,
  type OptionProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import { useUserToken } from 'src/services/hooks/user'

import { FormStep } from './FormStep'
import { TokenReveal } from './TokenReveal'

interface NewTokenFormProps {
  name: string
  expiration: OptionProps<string>
}

function NewTokenForm() {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const [createdToken, setCreatedToken] =
    useState<SdkModels.PersonalAccessToken | null>(null)

  const useFormMethods = useForm<NewTokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { create, isMutating: submitting } = useUserToken()

  const onSubmit = (token: NewTokenFormProps) => {
    const tokenCreate = {
      name: token.name,
      expiresAt: token.expiration?.value,
    }

    const onSuccess: Parameters<typeof create>[1] = (response) => {
      triggerNotification({
        resourceType: 'personal-access-token',
        operation: 'add',
      })

      setCreatedToken(response.data)
    }

    const onError: Parameters<typeof create>[2] = (err) => {
      setFormError(err)
    }

    create(tokenCreate, onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate({ to: '/profile/personal-access-tokens' })
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Token',
      component: <FormStep />,
      validateFields: ['name', 'expiration'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      {createdToken ? (
        <TokenReveal
          token={createdToken}
          onFinish={navigateToTokens}
        />
      ) : (
        <FormProvider {...useFormMethods}>
          <MultiStepForm<NewTokenFormProps>
            getValues={useFormMethods.getValues}
            trigger={useFormMethods.trigger}
            setError={useFormMethods.setError}
            errors={useFormMethods.formState.errors}
            clearErrors={useFormMethods.clearErrors}
            handleSubmit={useFormMethods.handleSubmit}
            steppersData={steppers}
            onSubmit={onSubmit}
            onCancel={navigateToTokens}
            submitting={submitting}
            error={formError}
          />
        </FormProvider>
      )}
    </Container>
  )
}

export { NewTokenForm }
export type { NewTokenFormProps }
