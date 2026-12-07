import { useState } from 'react'
import {
  MultiStepForm,
  type OptionProps,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import {
  Alert,
  Button,
  CopyToClipboard,
  Label,
  LoadStarship,
  FormText,
  Container,
  TokenStatus,
} from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import { formatDateTime } from 'src/utils/timeFormatters'

import { FormStep } from './FormStep'
import { StyledPre } from './styled'

interface TokenFormProps {
  expiration: OptionProps<string>
}

function ApiTokenRotateForm() {
  const { projectId, tokenId } = useParams({
    from: '/projects/$projectId/api-tokens/$tokenId/rotate/',
  })

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const [rotateToken, setRotateToken] =
    useState<SdkModels.ApiTokenRotateResponse | null>(null)

  const useFormMethods = useForm<TokenFormProps>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const isMobile = useMediaQuery('(max-width:600px)')

  const {
    data: token,
    rotate,
    isMutating: submitting,
  } = useProjectAPIToken(projectId, tokenId)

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
    navigate({
      to: '/projects/$projectId/api-tokens',
      params: { projectId },
    })
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Token',
      component: (
        <FormStep
          name={token?.name || ''}
          tokenRole={token?.role?.name || ''}
        />
      ),
      validateFields: ['expiration', 'role', 'name'],
    },
  ]

  if (!token && !projectId) {
    return <LoadStarship />
  }

  return (
    <Container shouldRemoveTopMargin>
      {rotateToken ? (
        <>
          <FormText title="API Token" />

          <Label
            value="Token Details"
            helpValue="This is details of the API Token you just renewed."
          />
          <StyledPre>
            <p>
              <strong>Name:</strong> {rotateToken.name}
            </p>
            <p>
              <strong>Status:</strong>{' '}
              <TokenStatus status={rotateToken.status} />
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
          <CopyToClipboard
            id="token"
            alwaysVisible={isMobile}
          >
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
          <MultiStepForm<TokenFormProps>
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

export { ApiTokenRotateForm }
export type { TokenFormProps }
