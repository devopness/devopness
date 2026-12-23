import { useState } from 'react'
import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type OptionProps,
  type StepperDataProps,
} from '@devopness/ui-react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNotifications } from 'src/hooks/notification'

import { FormStep } from './FormStep'
import { TokenReveal } from './TokenReveal'
import type { RevealedToken } from './TokenReveal'

type TokenKind = 'personal-access-token' | 'api-token'
type TokenMode = 'add' | 'rotate'

interface TokenFormValues {
  name: string
  expiration: OptionProps<string>
  role: OptionProps<string> | null
}

type SubmitTokenFn = (
  values: {
    name?: string
    roleId?: number
    expiresAt: string
  },
  callbackSuccess: (response: ApiResponse<RevealedToken>) => void,
  callbackError?: (error: SdkExceptions.ErrorResponseData) => void
) => void

interface TokenFormProps {
  kind: TokenKind
  mode: TokenMode
  projectId?: number
  token?: { name: string; role?: { name: string } | null }
  submit: SubmitTokenFn
  isLoading: boolean
  isSubmitting: boolean
  onCancel: () => void
}

function TokenForm({
  kind,
  mode,
  projectId,
  token,
  submit,
  isLoading,
  isSubmitting,
  onCancel,
}: TokenFormProps) {
  const { triggerNotification } = useNotifications()
  const isAdd = mode === 'add'
  const hasRole = kind === 'api-token'

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const [revealedToken, setRevealedToken] = useState<RevealedToken | null>(null)

  const useFormMethods = useForm<TokenFormValues>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const onSubmit = (formToken: TokenFormValues) => {
    const onSuccess: Parameters<SubmitTokenFn>[1] = (response) => {
      triggerNotification({
        resourceType: kind,
        operation: isAdd ? 'add' : 'rotate',
      })
      setRevealedToken(response.data)
    }

    const onError: Parameters<SubmitTokenFn>[2] = (err) => {
      setFormError(err)
    }

    submit(
      {
        ...(isAdd ? { name: formToken.name } : {}),
        ...(isAdd && hasRole ? { roleId: Number(formToken.role?.value) } : {}),
        expiresAt: formToken.expiration?.value,
      },
      onSuccess,
      onError
    )
  }

  const validateFields = isAdd
    ? hasRole
      ? ['name', 'expiration', 'role']
      : ['name', 'expiration']
    : ['expiration']

  const steppers: StepperDataProps[] = [
    {
      label: 'Token',
      component: (
        <FormStep
          kind={kind}
          mode={mode}
          projectId={projectId}
          tokenName={token?.name}
          tokenRole={token?.role?.name ?? undefined}
        />
      ),
      validateFields,
    },
  ]

  if (isLoading) {
    return (
      <Container shouldRemoveTopMargin>
        <FormLoading />
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      {revealedToken ? (
        <TokenReveal
          kind={kind}
          mode={mode}
          token={revealedToken}
          onFinish={onCancel}
        />
      ) : (
        <FormProvider {...useFormMethods}>
          <MultiStepForm<TokenFormValues>
            getValues={useFormMethods.getValues}
            trigger={useFormMethods.trigger}
            setError={useFormMethods.setError}
            errors={useFormMethods.formState.errors}
            clearErrors={useFormMethods.clearErrors}
            handleSubmit={useFormMethods.handleSubmit}
            steppersData={steppers}
            onSubmit={onSubmit}
            onCancel={onCancel}
            submitting={isSubmitting}
            error={formError}
          />
        </FormProvider>
      )}
    </Container>
  )
}

export { TokenForm }
export type { TokenFormProps, TokenFormValues, TokenKind, TokenMode }
