import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { getColor } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import { useRouter } from 'next/navigation'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Profile/Tokens/Revoke/FormStep'
import { useUserToken } from 'src/services/hooks/user'

interface TokenFormProps {
  name: string
}

type RevokeTokenFormParams = Pick<RouteParams, 'personalAccessTokenId'>

function RevokeTokenForm() {
  const { personalAccessTokenId } = useParams<RevokeTokenFormParams>() as {
    personalAccessTokenId: string
  }

  const { triggerNotification } = useNotifications()
  const routerNavigation = useRouter().push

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
  } = useUserToken(personalAccessTokenId)

  const onSubmit = () => {
    const onSuccess: Parameters<typeof revoke>[0] = () => {
      triggerNotification({
        resourceType: 'personal-access-token',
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
    routerNavigation('/profile/personal-access-tokens')
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep name={token?.name as string} />,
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
