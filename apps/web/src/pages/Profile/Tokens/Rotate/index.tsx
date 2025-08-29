import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { Alert, Label, Button } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'

import CopyToClipboard from 'src/components/CopyToClipboard'
import { Text, Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Profile/Tokens/Rotate/FormStep'
import { StyledPre } from 'src/pages/Profile/Tokens/Rotate/styled'
import { Status } from 'src/pages/Profile/Tokens/TokenStatus'
import { useUserToken } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

interface TokenFormProps {
  expiration: object & { value: string; label: string }
}

type RenewTokenFormParams = Pick<RouteParams, 'personalAccessTokenId'>

function RotateTokenForm() {
  const { personalAccessTokenId } = useParams<RenewTokenFormParams>() as {
    personalAccessTokenId: string
  }

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const [
    rotatedToken,
    setRotatedToken,
  ] = useState<SdkModels.PersonalAccessToken | null>(null)

  const useFormMethods = useForm<TokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const {
    data: token,
    rotate,
    isMutating: submitting,
  } = useUserToken(personalAccessTokenId)

  const onSubmit = (token: TokenFormProps) => {
    const tokenRotate = {
      tokenId: personalAccessTokenId,
      expiresAt: token.expiration?.value,
    }

    const onSuccess: Parameters<typeof rotate>[1] = (response) => {
      triggerNotification({
        resourceType: 'personal-access-token',
        operation: 'rotate',
      })

      setRotatedToken(response.data)
    }

    const onError: Parameters<typeof rotate>[2] = (err) => {
      setFormError(err)
    }

    rotate(tokenRotate, onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate('/profile/personal-access-tokens')
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep name={token?.name as string} />,
      validateFields: [
        'expiration',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      {rotatedToken ? (
        <>
          <Text title="Personal Access Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the token you just renewed."
          />
          <StyledPre>
            <p>
              <strong>Name:</strong> {rotatedToken.name}
            </p>
            <p>
              <strong>Status:</strong> <Status status={rotatedToken.status} />
            </p>
            <p>
              <strong>Expires At:</strong>{' '}
              {formatDateTime(rotatedToken.expires_at)}
            </p>
            <p>
              <strong>Updated At:</strong>{' '}
              {formatDateTime(rotatedToken.updated_at)}
            </p>
            <p>
              <strong>Created At:</strong>{' '}
              {formatDateTime(rotatedToken.created_at)}
            </p>
          </StyledPre>

          <Label
            value="Token String"
            helpValue="This is your personal access token. Copy it now!"
          />
          <CopyToClipboard id="token">
            <StyledPre>
              <code>{rotatedToken?.token}</code>
            </StyledPre>
          </CopyToClipboard>

          <Alert
            type="warning"
            alertDescription="Make sure to copy the token string. You won't be able to see it again!"
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <Button onClick={navigateToTokens}>Go to Tokens List</Button>
          </div>
        </>
      ) : (
        <FormProvider {...useFormMethods}>
          <Steppers<TokenFormProps>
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

export { RotateTokenForm as Rotate }
export type { TokenFormProps }
