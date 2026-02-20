import { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'

import { FormStep } from './FormStep'
import { TokenReveal } from './TokenReveal'

interface ApiTokenFormProps {
  name: string
  expiration: object & { value: string; label: string }
  role: object & { value: number | string; label: string }
}

function ApiTokenForm() {
  const { projectId } = useParams({
    from: '/projects/$projectId/api-tokens/add/',
  })
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const [
    createdToken,
    setCreatedToken,
  ] = useState<SdkModels.ApiToken | null>(null)

  const useFormMethods = useForm<ApiTokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { create, isMutating: submitting } = useProjectAPIToken(int(projectId))

  const onSubmit = (token: ApiTokenFormProps) => {
    const tokenCreate = {
      name: token.name,
      roleId: token.role.value as number,
      expiresAt: token.expiration?.value,
    }

    const onSuccess: Parameters<typeof create>[1] = (response) => {
      triggerNotification({
        resourceType: 'api-token',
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
    navigate({
      to: '/projects/$projectId/api-tokens',
      params: { projectId },
    })
  }

  const steppers: StepperDataProps<ApiTokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep />,
      validateFields: [
        'name',
        'expiration',
        'role',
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
          <Steppers<ApiTokenFormProps>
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

export { ApiTokenForm }
