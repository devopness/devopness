import { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { Container, type OptionProps } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'

import { FormStep } from './FormStep'
import { TokenReveal } from './TokenReveal'

interface ApiTokenFormProps {
  name: string
  expiration: OptionProps<string>
  role: OptionProps<number | string> | null
}

function ApiTokenForm({ projectId }: { projectId: number }) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const [createdToken, setCreatedToken] = useState<SdkModels.ApiToken | null>(
    null
  )

  const useFormMethods = useForm<ApiTokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { create, isMutating: submitting } = useProjectAPIToken(projectId)

  const onSubmit = (token: ApiTokenFormProps) => {
    const tokenCreate = {
      name: token.name,
      roleId: token.role?.value as number,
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

  const steppers: StepperDataProps[] = [
    {
      label: 'Token',
      component: <FormStep projectId={projectId} />,
      validateFields: ['name', 'expiration', 'role'],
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
          <MultiStepForm<ApiTokenFormProps>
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

export { ApiTokenForm }
export type { ApiTokenFormProps }
