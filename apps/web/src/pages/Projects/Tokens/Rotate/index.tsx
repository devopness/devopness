import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { Alert, Label, Button } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'

import CopyToClipboard from 'src/components/CopyToClipboard'
import { Text, Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import LoadStarship from 'src/components/LoadStarship'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { FormStep } from 'src/pages/Projects/Tokens/Rotate/FormStep'
import { StyledPre } from 'src/pages/Projects/Tokens/Rotate/styled'
import { Status } from 'src/pages/Projects/Tokens/TokenStatus'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

interface TokenFormProps {
  expiration: object & { value: string; label: string }
}

type RenewTokenFormParams = Pick<RouteParams, 'projectId' | 'tokenId'>

function RotateTokenForm() {
  const { projectId, tokenId } = useParams<RenewTokenFormParams>() as {
    projectId: string
    tokenId: string
  }

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const [
    renewedToken,
    setRenewedToken,
  ] = useState<SdkModels.ApiTokenRotateResponse | null>(null)

  const useFormMethods = useForm<TokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const {
    data: token,
    rotate,
    isMutating: submitting,
  } = useProjectAPIToken(int(projectId), tokenId)

  const onSubmit = (formToken: TokenFormProps) => {
    const renewData = {
      expiresAt: formToken.expiration?.value,
    }

    const onSuccess: Parameters<typeof rotate>[1] = (response) => {
      triggerNotification({
        resourceType: 'api-token',
        operation: 'renew',
      })
      setRenewedToken(response.data)
    }

    const onError: Parameters<typeof rotate>[2] = (err) => {
      setFormError(err)
    }

    rotate(renewData, onSuccess, onError)
  }

  const navigateToTokens = () => {
    navigate(`/projects/${projectId}/api-tokens`)
  }

  const steppers: StepperDataProps<TokenFormProps>[] = [
    {
      label: 'Token',
      component: (
        <FormStep
          name={token?.name || ''}
          tokenRole={token?.role?.name || ''}
        />
      ),
      validateFields: [
        'expiration',
        'role',
        'name',
      ],
    },
  ]

  if (!token && !projectId) {
    return <LoadStarship />
  }

  return (
    <Container noTopMargin>
      {renewedToken ? (
        <>
          <Text title="API Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the API Token you just renewed."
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
            helpValue="This is your API Token. Copy it now!"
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

export { RotateTokenForm as Rotate }
export type { TokenFormProps }
