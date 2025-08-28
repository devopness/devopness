import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useParams, useNavigate } from '@reach/router'

import { TokenReveal } from '../TokenReveal'
import { FormStep } from './FormStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'

interface NewTokenFormProps {
  name: string
  expiration: object & { value: string; label: string }
  role: object & { value: number; label: string }
}

type NewProjectAPITokenPageParams = Pick<RouteParams, 'projectId'>

function NewTokenForm() {
  const { projectId } = useParams<NewProjectAPITokenPageParams>()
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

  const useFormMethods = useForm<NewTokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { create, isMutating: submitting } = useProjectAPIToken(int(projectId))

  const onSubmit = (token: NewTokenFormProps) => {
    const tokenCreate = {
      name: token.name,
      roleId: token.role.value,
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
    navigate(`/projects/${projectId}/api-tokens`)
  }

  const steppers: StepperDataProps<NewTokenFormProps>[] = [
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
export type {
  NewTokenFormProps as TokenFormProps,
  NewProjectAPITokenPageParams,
}
