import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { Alert, Label, Button } from '@devopness/ui-react'
import { useNavigate } from '@reach/router'

import { Status } from '../styled'
import { FormStep } from './FormStep'
import { StyledPre } from './styled'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { Text, Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import type {
  UserPersonalAccessTokenAllowedExpiration,
  UserPersonalAccessToken,
} from 'src/services/hooks/user'
import { useUserTokens } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

interface NewTokenFormProps {
  name: string
  expiration: object & { value: UserPersonalAccessTokenAllowedExpiration }
}

function NewTokenForm() {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const [
    createdToken,
    setCreatedToken,
  ] = useState<UserPersonalAccessToken | null>(null)

  const useFormMethods = useForm<NewTokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { create, isMutating: submitting } = useUserTokens({
    shouldFetch: false,
  })

  const onSubmit = (token: NewTokenFormProps) => {
    const tokenCreate = {
      name: token.name,
      expiresIn: token.expiration?.value,
    }

    const onSuccess: Parameters<typeof create>[1] = (
      response: ApiResponse<UserPersonalAccessToken>
    ) => {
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
    navigate('/profile/tokens')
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
        <>
          <Text title="Personal Access Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the token you just created."
          />
          <StyledPre>
            <p>
              <strong>Name:</strong> {createdToken.name}
            </p>
            <p>
              <strong>Status:</strong> <Status status={createdToken.status} />
            </p>
            <p>
              <strong>Expires At:</strong>{' '}
              {formatDateTime(createdToken.expires_at)}
            </p>
            <p>
              <strong>Updated At:</strong>{' '}
              {formatDateTime(createdToken.updated_at)}
            </p>
            <p>
              <strong>Created At:</strong>{' '}
              {formatDateTime(createdToken.created_at)}
            </p>
          </StyledPre>

          <Label
            value="Token String"
            helpValue="This is your personal access token. Copy it now!"
          />
          <CopyToClipboard id="token">
            <StyledPre>
              <code>{createdToken?.token}</code>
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
