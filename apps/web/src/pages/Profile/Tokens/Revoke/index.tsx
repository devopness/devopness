import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { getColor } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'

import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Profile/Tokens/Revoke/FormStep'
import type { UserPersonalAccessToken } from 'src/services/hooks/user'
import { useUserTokens } from 'src/services/hooks/user'

interface TokenFormProps {
  name: string
}

type RenewTokenFormParams = Pick<RouteParams, 'tokenId'>

function RevokeTokenForm() {
  const { tokenId } = useParams<RenewTokenFormParams>() as { tokenId: string }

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
  } = useUserTokens<UserPersonalAccessToken>({
    tokenId: tokenId,
  })

  const onSubmit = () => {
    const onSuccess: Parameters<typeof revoke>[1] = () => {
      triggerNotification({
        resourceType: 'personal-access-token',
        operation: 'revoke',
      })

      navigateToTokens()
    }

    const onError: Parameters<typeof revoke>[2] = (err) => {
      setFormError(err)
    }

    revoke(tokenId, onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate('/profile/tokens')
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep name={token.name} />,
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
