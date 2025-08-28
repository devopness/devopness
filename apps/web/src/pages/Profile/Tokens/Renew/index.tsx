import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { Alert, Label, Button } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'

import CopyToClipboard from 'src/components/CopyToClipboard'
import { Text, Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Profile/Tokens/Renew/FormStep'
import { StyledPre } from 'src/pages/Profile/Tokens/Renew/styled'
import { Status } from 'src/pages/Profile/Tokens/styled'
import type {
  UserPersonalAccessTokenAllowedExpiration,
  UserPersonalAccessToken,
} from 'src/services/hooks/user'
import { useUserTokens } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

interface TokenFormProps {
  expiration: object & { value: UserPersonalAccessTokenAllowedExpiration }
}

type RenewTokenFormParams = Pick<RouteParams, 'tokenId'>

function RenewTokenForm() {
  const { tokenId } = useParams<RenewTokenFormParams>() as { tokenId: string }

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const [
    renewedToken,
    setRenewedToken,
  ] = useState<UserPersonalAccessToken | null>(null)

  const useFormMethods = useForm<TokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const {
    data: token,
    renew,
    isMutating: submitting,
  } = useUserTokens<UserPersonalAccessToken>({
    tokenId: tokenId,
  })

  const onSubmit = (token: TokenFormProps) => {
    const tokenRenew = {
      tokenId: tokenId,
      expiresIn: token.expiration?.value,
    }

    const onSuccess: Parameters<typeof renew>[1] = (
      response: ApiResponse<UserPersonalAccessToken>
    ) => {
      triggerNotification({
        resourceType: 'personal-access-token',
        operation: 'renew',
      })

      setRenewedToken(response.data)
    }

    const onError: Parameters<typeof renew>[2] = (err) => {
      setFormError(err)
    }

    renew(tokenRenew, onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate('/profile/tokens')
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: <FormStep name={token.name} />,
      validateFields: [
        'expiration',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      {renewedToken ? (
        <>
          <Text title="Personal Access Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the token you just renewed."
          />
          <StyledPre>
            <p>
              <strong>Name:</strong> {renewedToken.name}
            </p>
            <p>
              <strong>Status:</strong> <Status status={renewedToken.status} />
            </p>
            <p>
              <strong>Expires At:</strong>{' '}
              {formatDateTime(renewedToken.expires_at)}
            </p>
            <p>
              <strong>Updated At:</strong>{' '}
              {formatDateTime(renewedToken.updated_at)}
            </p>
            <p>
              <strong>Created At:</strong>{' '}
              {formatDateTime(renewedToken.created_at)}
            </p>
          </StyledPre>

          <Label
            value="Token String"
            helpValue="This is your personal access token. Copy it now!"
          />
          <CopyToClipboard id="token">
            <StyledPre>
              <code>{renewedToken?.token}</code>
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

export { RenewTokenForm as Renew }
export type { TokenFormProps }
