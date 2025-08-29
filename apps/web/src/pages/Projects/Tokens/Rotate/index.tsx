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
    rotateToken,
    setRotateToken,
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
    const rotateData = {
      expiresAt: formToken.expiration?.value,
    }

    const onSuccess: Parameters<typeof rotate>[1] = (response) => {
      triggerNotification({
        resourceType: 'api-token',
        operation: 'rotate',
      })
      setRotateToken(response.data)
    }

    const onError: Parameters<typeof rotate>[2] = (err) => {
      setFormError(err)
    }

    rotate(rotateData, onSuccess, onError)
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
      {rotateToken ? (
        <>
          <Text title="API Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the API Token you just renewed."
          />
          <StyledPre>
            <p>
              <strong>Name:</strong> {rotateToken.name}
            </p>
            <p>
              <strong>Status:</strong> <Status status={rotateToken.status} />
            </p>
            <p>
              <strong>Expires At:</strong>{' '}
              {formatDateTime(rotateToken.expires_at)}
            </p>
            <p>
              <strong>Updated At:</strong>{' '}
              {formatDateTime(rotateToken.updated_at)}
            </p>
            <p>
              <strong>Created At:</strong>{' '}
              {formatDateTime(rotateToken.created_at)}
            </p>
          </StyledPre>

          <Label
            value="Token String"
            helpValue="This is your API Token. Copy it now!"
          />
          <CopyToClipboard id="token">
            <StyledPre>
              <code>{rotateToken?.token}</code>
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
