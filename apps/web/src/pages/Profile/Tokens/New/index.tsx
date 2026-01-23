import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import { useRouter } from 'next/navigation'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useUserToken } from 'src/services/hooks/user'
import { TokenReveal } from '../TokenReveal'
import { FormStep } from './FormStep'

interface NewTokenFormProps {
  name: string
  expiration: object & { value: string; label: string }
}

function NewTokenForm() {
  const routerNavigation = useRouter().push
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const [
    createdToken,
    setCreatedToken,
  ] = useState<SdkModels.PersonalAccessToken | null>(null)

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
    routerNavigation('/profile/personal-access-tokens')
  }

  const steppers: StepperDataProps<NewTokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep />,
      validateFields: [
        'name',
        'expiration',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      {createdToken ? (
        <TokenReveal
          token={createdToken}
          onFinish={navigateToTokens}
        />
      ) : (
        <FormProvider {...useFormMethods}>
          <Steppers<NewTokenFormProps>
            useFormMethods={useFormMethods}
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

export { NewTokenForm as New }
export type { NewTokenFormProps as TokenFormProps }
