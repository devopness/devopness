import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { getColor } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'

import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import LoadStarship from 'src/components/LoadStarship'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Projects/Tokens/Revoke/FormStep'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'

interface TokenFormProps {
  name: string
}

type RevokeTokenFormParams = Pick<RouteParams, 'projectId' | 'tokenId'>

function RevokeTokenForm() {
  const { projectId, tokenId } = useParams<RevokeTokenFormParams>() as {
    projectId: string
    tokenId: string
  }

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<TokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const {
    data: token,
    revoke,
    isMutating: submitting,
  } = useProjectAPIToken(int(projectId), tokenId)

  if (!token && !projectId) {
    return <LoadStarship />
  }

  const onSubmit = () => {
    const onSuccess: Parameters<typeof revoke>[0] = () => {
      triggerNotification({
        resourceType: 'api-token',
        operation: 'revoke',
      })

      navigateToTokens()
    }

    const onError: Parameters<typeof revoke>[1] = (err) => {
      setFormError(err)
    }

    revoke(onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate(`/projects/${projectId}/api-tokens`)
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep name={token?.name || ''} />,
      validateFields: [
        'name',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<TokenFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={navigateToTokens}
          submitting={submitting}
          error={formError}
          confirmButton={{
            value: 'Revoke Token',
            backgroundColor: getColor('red.500'),
            borderColor: getColor('red.500'),
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { RevokeTokenForm as Revoke }
export type { TokenFormProps }
