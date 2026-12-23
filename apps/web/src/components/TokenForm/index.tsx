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

type TokenKind = 'personal-access-token' | 'project-api-token'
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
  /** Kind of token being created or rotated. */
  kind: TokenKind
  /** Whether the form creates a token or rotates an existing one. */
  mode: TokenMode
  /** Project that owns a Project API Token, needed to load roles on add. */
  projectId?: number
  /** Existing token details, shown read-only on rotate. */
  token?: { name: string; role?: { name: string } | null }
  /** Calls the matching hook operation with the form values. */
  submit: SubmitTokenFn
  /** Whether initial token data is still loading. */
  isLoading: boolean
  /** Whether a submit request is in flight. */
  isSubmitting: boolean
  /** Called by Cancel and by "Go to Tokens List". */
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
  const isProjectToken = kind === 'project-api-token'

  // Notification labels use the API resource type, which calls Project API Tokens "api-token".
  const notificationResourceType = isProjectToken
    ? 'api-token'
    : 'personal-access-token'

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
        resourceType: notificationResourceType,
        operation: isAdd ? 'add' : 'rotate',
      })
      setRevealedToken(response.data)
    }

    const onError: Parameters<SubmitTokenFn>[2] = setFormError
    const expiresAt = formToken.expiration.value

    if (isProjectToken && isAdd) {
      submit(
        {
          name: formToken.name,
          roleId: Number(formToken.role?.value),
          expiresAt,
        },
        onSuccess,
        onError
      )
      return
    }

    if (isAdd) {
      submit({ name: formToken.name, expiresAt }, onSuccess, onError)
      return
    }

    submit({ expiresAt }, onSuccess, onError)
  }

  let validateFields = ['expiration']
  if (isAdd) {
    validateFields = ['name', 'expiration']
    if (isProjectToken) {
      validateFields = ['name', 'expiration', 'role']
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Token',
      component: (
        <FormStep
          mode={mode}
          kind={kind}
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

  if (revealedToken) {
    return (
      <Container shouldRemoveTopMargin>
        <TokenReveal
          kind={kind}
          mode={mode}
          token={revealedToken}
          onFinish={onCancel}
        />
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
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
    </Container>
  )
}

export { TokenForm }
export type { TokenFormProps, TokenFormValues, TokenKind, TokenMode }
