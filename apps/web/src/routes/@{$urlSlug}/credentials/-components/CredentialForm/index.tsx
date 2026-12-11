import React, { useEffect, useState } from 'react'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type OptionProps,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useLocation, useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import { useCredential } from 'src/services/hooks/credentials'
import {
  fetcher as fetchCredentialSettings,
  useOrganizationCredentialSettings,
} from 'src/services/hooks/credentials/organizationCredentialSettings'
import type { OAuthCallbackState } from 'src/utils/oauthState'
import { encodeOAuthState } from 'src/utils/oauthState'
import { isDefined } from 'src/utils/typeGuards'

import type { CredentialStepFormData } from './steps/cloud-provider/CredentialStep'
import { CredentialStep } from './steps/cloud-provider/CredentialStep'
import type { ProviderStepFormData } from './steps/ProviderStep'
import ProviderStep from './steps/ProviderStep'
import { AuthMethodStep } from './steps/source-provider/AuthMethodStep'
import { ProviderRedirectStep } from './steps/source-provider/ProviderRedirectStep'

type MutateCredentialFormData = ProviderStepFormData &
  CredentialStepFormData & {
    auth_method?: string | OptionProps<string>
  }

interface CredentialFormProps {
  organizationId: string
  credentialId?: number
  mode: 'add' | 'edit'
}

function CredentialForm({
  organizationId,
  credentialId,
  mode,
}: CredentialFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const { search } = useLocation()
  const returnTo = (search as any).returnTo as string | undefined
  // The router may parse `?provider=` into a non-string (e.g. `123` -> number,
  // `true` -> boolean, repeated keys -> array), so a type cast is not enough.
  // Ignore anything that is not a string to avoid crashing while matching.
  const rawProviderParam: unknown = (search as any).provider
  const providerParam =
    typeof rawProviderParam === 'string' ? rawProviderParam : undefined

  const {
    data: staticCredentialData,
    isLoading: isLoadingStaticCredentialData,
  } = useStaticCredential()

  const providerOptions = (staticCredentialData?.supported_providers
    .filter(({ code }) => code !== SdkModels.StaticCloudProviderCode.SelfHosted)
    .map(({ name, code, type }) => ({
      value: code,
      label: name,
      icon: code,
      credential_type: type,
      // The SDK defines providers with string types for retrieval (e.g. Credential.provider_type)
      // but expects strict enums for creation (e.g. CredentialEnvironmentCreate.provider_type).
      // This discrepancy prevents the mapped data array from perfectly satisfying the
      // strict generic types expected by the RadioSelectCards/ProviderStep component props.
      // see: https://linear.app/devopness/issue/DVN-16638/sdk-js-21470-credential-tipagem-credentialprovider-type
      // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
    })) ?? []) satisfies React.ComponentPropsWithoutRef<
    typeof ProviderStep
  >['providers']

  const isEditRoute = mode === 'edit'

  /**
   * Resolves the `?provider=` query param to one of the supported provider options.
   * Accepts the provider code (e.g. `gcp`, `aws`, `github`) or a slug of the
   * provider display name (e.g. `google-cloud`, `digital-ocean`), case-insensitive
   * and ignoring separators, so `Digital-Ocean` matches `DigitalOcean`.
   */
  const findProviderOption = (param: string) => {
    const normalize = (value: string) =>
      value.toLowerCase().replace(/[^a-z0-9]/g, '')

    const normalizedParam = normalize(param)
    if (normalizedParam === '') return undefined

    return providerOptions.find(
      ({ value, label }) =>
        normalize(value) === normalizedParam ||
        normalize(label) === normalizedParam
    )
  }

  const useFormMethods = useForm<MutateCredentialFormData>({
    mode: 'onBlur',
  })
  const credentialType = useFormMethods.watch('provider_type')
  const isSourceCredential = credentialType === 'source_provider'

  const {
    data: credential,
    create,
    update,
    isMutating,
    isLoading: isLoadingCredential,
  } = useCredential(isEditRoute ? credentialId : undefined, {
    onSuccess: ({ data }) => {
      if (!isDefined(data) || useFormMethods.formState.isDirty) return

      useFormMethods.reset({
        name: data.name,
        provider_type: data.provider_type,
        provider: {
          value: data.provider.code,
          label: data.provider.code_human_readable,
          icon: data.provider.code,
        },
        auth_method: data.provider_auth_type,
      })
    },
  })
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)

  // Using useWatch instead of watch() to avoid onBlur delay that causes missing inputs
  const { provider, auth_method } = useWatch<MutateCredentialFormData>({
    control: useFormMethods.control,
  })
  const providerCode = provider?.value

  const { data: credentialSettings, isLoading: isLoadingCredentialSettings } =
    useOrganizationCredentialSettings({
      organizationId,
      provider: providerCode,
      state: {
        ...(returnTo && { return_to: returnTo }),
      },
    })

  // Check if settings has auth_methods (source provider with auth methods)
  const isSourceProviderSettings = (
    settings: unknown
  ): settings is SdkModels.SourceProviderSettings => {
    return (
      typeof settings === 'object' &&
      settings !== null &&
      'auth_methods' in settings &&
      Array.isArray((settings as SdkModels.SourceProviderSettings).auth_methods)
    )
  }

  const authMethods: SdkModels.SourceProviderAuthMethodSettings[] =
    isSourceProviderSettings(credentialSettings?.settings)
      ? credentialSettings.settings.auth_methods
      : []

  // Form state stores auth_method as object {value, label} in add mode (from SelectCustom),
  // but as string in edit mode (from credential.provider_auth_type). This normalizes both.
  const getAuthTypeValue = (
    authMethod: string | { value?: string } | undefined
  ): string | undefined => {
    if (!authMethod) return undefined

    if (typeof authMethod === 'string') return authMethod

    if (typeof authMethod === 'object' && 'value' in authMethod) {
      return authMethod.value
    }

    return undefined
  }

  const isSourceProviderWithAuthMethods = authMethods.length > 0

  const credentialFields = isSourceProviderWithAuthMethods
    ? []
    : isSourceProviderSettings(credentialSettings?.settings)
      ? []
      : ((
          credentialSettings?.settings as SdkModels.CloudProviderSettings
        )?.input_settings?.map(({ name }) => name) ?? [])

  const isLoadingStaticData = isLoadingStaticCredentialData
  const isLoading = (isEditRoute && isLoadingCredential) || isLoadingStaticData

  useEffect(() => {
    if (!isEditRoute) return
    if (!isDefined(credential) || useFormMethods.formState.isDirty) return

    useFormMethods.reset({
      name: credential.name,
      provider_type: credential.provider_type,
      provider: {
        value: credential.provider.code,
        label: credential.provider.code_human_readable,
        icon: credential.provider.code,
      },
      auth_method: credential.provider_auth_type,
    })
  }, [isEditRoute, credential])

  // Add mode: pre-select the provider from the `?provider=` query param.
  // This must re-run when the static provider list finishes loading, since on a
  // cold page load `providerOptions` is empty during the first render.
  useEffect(() => {
    if (isEditRoute) return
    if (!isDefined(providerParam) || providerOptions.length === 0) return

    // If the provider has already been set (e.g. the user actively picked one),
    // don't overwrite it so we avoid locking the user into the `providerParam` option.
    if (isDefined(useFormMethods.getValues('provider'))) return

    const selectedProvider = findProviderOption(providerParam)
    if (!isDefined(selectedProvider)) return

    useFormMethods.setValue('provider', selectedProvider as any, {
      shouldValidate: true,
    })
    useFormMethods.setValue('provider_type', selectedProvider.credential_type, {
      shouldValidate: true,
    })
  }, [isEditRoute, providerParam, staticCredentialData])

  // Set default auth_method when auth methods are loaded
  useEffect(() => {
    if (!isSourceCredential || !isSourceProviderWithAuthMethods) return

    const currentAuthMethod = useFormMethods.getValues('auth_method')

    // If user has already selected a method or in edit mode with existing credential, don't override
    if (isDefined(currentAuthMethod)) return

    // In edit mode, don't auto-select - wait for credential data to load
    if (isEditRoute) return

    // Auto-select if only one method available
    if (authMethods.length === 1) {
      useFormMethods.setValue('auth_method', authMethods[0].auth_type)
    }
    // For multiple methods, set to undefined to show selection step
    else if (authMethods.length > 1) {
      useFormMethods.setValue('auth_method', undefined)
    }
  }, [
    isSourceCredential,
    isSourceProviderWithAuthMethods,
    authMethods,
    isEditRoute,
  ])

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  // Determine if we have fully loaded credential settings for the selected provider.
  // This prevents flickering by ensuring steps remain stable until data is ready.
  const hasLoadedProviderSettings =
    !isDefined(providerCode) || // No provider selected yet - initial state is stable
    !isLoadingCredentialSettings // Provider selected and settings finished loading

  // Only determine credential type and auth methods when settings are loaded to prevent
  // premature step changes that cause flickering
  const resolvedIsSourceCredential =
    hasLoadedProviderSettings && isSourceCredential

  const resolvedIsSourceProviderWithAuthMethods =
    hasLoadedProviderSettings && isSourceProviderWithAuthMethods

  const resolvedCredentialFields = hasLoadedProviderSettings
    ? credentialFields
    : []

  const steppersData: StepperDataProps[] = [
    {
      label: 'Provider',
      component: (
        <ProviderStep
          credential={credential}
          // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
          providers={providerOptions}
          selectedValue={providerCode}
        />
      ),
      // Skip 'provider' validation in edit mode to avoid react-hook-form errors for the
      // disabled and read-only field, as the provider is already fixed and doesn't
      // require further validation.
      validateFields: isEditRoute ? [] : ['provider'],
    },
    // Configuration step - always present to maintain stable stepper UI
    {
      label: 'Configuration',
      component: hasLoadedProviderSettings ? (
        // Show actual configuration based on provider type once settings are loaded
        resolvedIsSourceCredential &&
        resolvedIsSourceProviderWithAuthMethods ? (
          <AuthMethodStep
            providerCode={providerCode ?? ''}
            authMethods={authMethods}
            providerLabel={provider?.label}
            mode={mode}
            credentialName={credential?.name}
          />
        ) : (
          <CredentialStep
            // Force component re-mount using 'providerCode' as a key to ensure a full refresh
            // of dynamic fields when the provider changes, avoiding stale states and ensuring
            // the configuration step is properly re-initialized.
            key={providerCode}
            credential={credential}
            settings={
              credentialSettings?.settings &&
              !isSourceProviderSettings(credentialSettings.settings)
                ? (credentialSettings.settings.input_settings ?? [])
                : []
            }
          />
        )
      ) : (
        // Show loading placeholder while credential settings are being fetched
        <FormLoading />
      ),
      validateFields:
        resolvedIsSourceCredential && resolvedIsSourceProviderWithAuthMethods
          ? ['auth_method']
          : ['name', ...resolvedCredentialFields],
    },
    // For source providers: show redirect warning step when auth method is selected
    ...(resolvedIsSourceCredential &&
    resolvedIsSourceProviderWithAuthMethods &&
    auth_method
      ? [
          {
            label: 'Authentication',
            component: (
              <ProviderRedirectStep
                authMethodSettings={authMethods.find(
                  (method) => method.auth_type === getAuthTypeValue(auth_method)
                )}
              />
            ),
            validateFields: [],
          },
        ]
      : []),
  ]

  const onCancel = () => {
    if (returnTo) {
      navigate({ to: returnTo as any })
      return
    }

    navigate({
      to:
        isEditRoute && isDefined(credentialId)
          ? `/@${organizationId}/credentials/${credentialId}`
          : `/@${organizationId}/credentials`,
    })
  }

  const onSubmit: SubmitHandler<MutateCredentialFormData> = async (data) => {
    if (!isDefined(organizationId)) return

    const { provider_type, provider, name, auth_method, ...credentialData } =
      data as typeof data & SdkModels.CredentialInputSettings['credential']

    // Safely resolve provider details using fallback from the existing 'credential' data
    // to prevent 'undefined' property errors during submission when fields are disabled
    // or missing from the form context.
    const providerCode = provider?.value ?? credential?.provider.code
    const providerType = provider_type ?? credential?.provider_type

    if (providerType === 'source_provider') {
      // Fetch credential settings to get auth methods and connect_url
      const credentialSettings = await fetchCredentialSettings([
        organizationId,
        providerCode,
        undefined, // Don't encode state yet - we'll build it properly below
      ])

      // Access auth_methods from settings object
      const authMethods = isSourceProviderSettings(
        credentialSettings.data.settings
      )
        ? credentialSettings.data.settings.auth_methods
        : []

      if (authMethods.length === 0) return

      // Find the selected auth method or default to first one
      const authTypeValue = getAuthTypeValue(auth_method)
      const selectedMethod =
        authMethods.find((method) => method.auth_type === authTypeValue) ??
        authMethods[0]

      const providerConfig = selectedMethod?.provider_config ?? []

      // Build complete OAuth state with all required information
      const oauthState: OAuthCallbackState = {
        provider: providerCode,
        auth_type: selectedMethod.auth_type,
        organization_id: organizationId,
        mode: mode,
        ...(mode === 'edit' && credentialId && { credential_id: credentialId }),
        ...(returnTo && { return_to: returnTo }),
        provider_config: providerConfig,
      }

      // Encode state for OAuth flow (UTF-8 safe)
      const encodedState = encodeOAuthState(oauthState)

      // Re-fetch credential settings with encoded state to get final connect_url
      const finalCredentialSettings = await fetchCredentialSettings([
        organizationId,
        providerCode,
        encodedState,
      ])

      const finalAuthMethods = isSourceProviderSettings(
        finalCredentialSettings.data.settings
      )
        ? finalCredentialSettings.data.settings.auth_methods
        : []

      const finalMethod =
        finalAuthMethods.find((method) => method.auth_type === authTypeValue) ??
        finalAuthMethods[0]

      const redirectUrl = finalMethod?.connect_url

      if (!isDefined(redirectUrl)) {
        // No redirect URL received from provider settings
        return
      }

      // Redirect to provider authorization
      window.location.href = redirectUrl
      return
    }

    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: credentialId,
        organizationId,
        active: true,
        name,
        // SDK requires strict enums for provider_type and provider_code during creation/update,
        // but generic models return these as strings. See: https://linear.app/devopness/issue/DVN-16638
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_type: providerType,
        provider_code: providerCode,
        settings: {
          credential: credentialData,
        },
      },
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'credential',
          provider_name: providerCode,
          id: data.name,
        })
        triggerNotification({
          resourceType: 'credential',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (isEditRoute) {
          navigate({
            to: `/@${organizationId}/credentials/${credentialId}`,
          })
          return
        }

        if (returnTo) {
          navigate({ to: returnTo as any })
          return
        }

        if (isDefined(response?.id)) {
          navigate({
            to: `/@${organizationId}/credentials/${response.id}`,
          })
        } else {
          navigate({
            to: `/@${organizationId}/credentials`,
          })
        }
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<MutateCredentialFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          error={formError}
          submitting={isMutating}
        />
      </FormProvider>
    </Container>
  )
}

export { CredentialForm }
