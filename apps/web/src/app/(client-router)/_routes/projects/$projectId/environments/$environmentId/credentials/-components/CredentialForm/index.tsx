import React, { useEffect, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useLocation, useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import { useCredential } from 'src/services/hooks/credentials'
import {
  fetcher as fetchCredentialSettings,
  useCredentialSettings,
} from 'src/services/hooks/credentials/credentialSettings'
import { isDefined } from 'src/utils/type-guards'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import type { ProviderStepFormData } from './ProviderStep'
import ProviderStep from './ProviderStep'
import { RedirectStep } from './RedirectStep'

type MutateCredentialFormData = ProviderStepFormData & CredentialStepFormData

interface CredentialFormProps {
  projectId: number
  environmentId: number
  credentialId?: number
  mode: 'add' | 'edit'
}

function CredentialForm({
  projectId,
  environmentId,
  credentialId,
  mode,
}: CredentialFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const { search } = useLocation()
  const returnTo = (search as any).returnTo as string | undefined
  const providerParam = (search as any).provider as string | undefined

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

  const useFormMethods = useForm<MutateCredentialFormData>({
    mode: 'onBlur',
    defaultValues:
      !isEditRoute && isDefined(providerParam) && providerOptions.length > 0
        ? {
            provider: providerOptions.find(
              ({ value }) => value === providerParam
            ) as any,
            provider_type: providerOptions.find(
              ({ value }) => value === providerParam
            )?.credential_type as any,
          }
        : undefined,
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
      })
    },
  })
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  // 'useWatch' ensures the component re-renders immediately upon provider selection,
  // bypassing the 'onBlur' delay to trigger 'useCredentialSettings' without waiting
  // for field focus loss, which prevents the "missing inputs" issue in the next step.
  const { provider } = useWatch<MutateCredentialFormData>({
    control: useFormMethods.control,
  })
  const providerCode = provider?.value

  const { data: credentialSettings, isLoading: isLoadingCredentialSettings } =
    useCredentialSettings({
      environmentId,
      provider: providerCode,
    })
  const credentialFields =
    credentialSettings?.settings.input_settings.map(({ name }) => name) ?? []

  const isLoadingStaticData = isLoadingStaticCredentialData
  const isLoading = (isEditRoute && isLoadingCredential) || isLoadingStaticData

  useEffect(() => {
    if (isEditRoute) {
      if (!isDefined(credential) || useFormMethods.formState.isDirty) return

      useFormMethods.reset({
        name: credential.name,
        provider_type: credential.provider_type,
        provider: {
          value: credential.provider.code,
          label: credential.provider.code_human_readable,
          icon: credential.provider.code,
        },
      })
    } else {
      if (!isDefined(providerParam) || providerOptions.length === 0) return

      const currentProvider = useFormMethods.getValues('provider')

      // If the provider has already been initialized (either by defaultValues or
      // by the user actively selecting a component), we shouldn't overwrite it
      // so we avoid locking the user into a single 'providerParam' option.
      if (isDefined(currentProvider)) return

      const selectedProvider = providerOptions.find(
        ({ value }) => value === providerParam
      )

      if (selectedProvider) {
        useFormMethods.setValue('provider', selectedProvider as any)
        useFormMethods.setValue(
          'provider_type',
          selectedProvider.credential_type as any
        )
      }
    }
  }, [
    credential,
  ])

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const steppersData: StepperDataProps<MutateCredentialFormData>[] = [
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
      validateFields: isEditRoute
        ? []
        : [
            'provider',
          ],
    },
    isSourceCredential
      ? {
          label: 'Authentication',
          component: <RedirectStep />,
          validateFields: [],
        }
      : {
          label: 'Configuration',
          component: (
            <CredentialStep
              // Force component re-mount using 'providerCode' as a key to ensure a full refresh
              // of dynamic fields when the provider changes, avoiding stale states and ensuring
              // the configuration step is properly re-initialized.
              key={providerCode}
              credential={credential}
              settings={credentialSettings?.settings.input_settings ?? []}
            />
          ),
          validateFields: [
            'name',
            ...credentialFields,
          ],
        },
  ]

  const onCancel = () => {
    if (returnTo) {
      navigate({ to: returnTo as any })
      return
    }

    navigate({
      to:
        isEditRoute && isDefined(credentialId)
          ? `/projects/${projectId}/environments/${environmentId}/credentials/${credentialId}`
          : `/projects/${projectId}/environments/${environmentId}/credentials`,
    })
  }

  const onSubmit: SubmitHandler<MutateCredentialFormData> = async (data) => {
    if (!isDefined(environmentId)) return

    const { provider_type, provider, name, ...credentialData } =
      data as typeof data & SdkModels.CredentialInputSettings['credential']

    // Safely resolve provider details using fallback from the existing 'credential' data
    // to prevent 'undefined' property errors during submission when fields are disabled
    // or missing from the form context.
    const providerCode = provider?.value ?? credential?.provider.code
    const providerType = provider_type ?? credential?.provider_type

    if (providerType === 'source_provider') {
      const credentialSettings = await fetchCredentialSettings([
        environmentId,
        providerCode,
      ])
      const { connect_url } = credentialSettings.data.settings
      if (!isDefined(connect_url)) return

      const finalUrl = new URL(connect_url)

      if (returnTo) {
        finalUrl.searchParams.append('return_to', returnTo)
      }

      window.location.href = finalUrl.toString()
      return
    }

    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: credentialId,
        environmentId,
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
            to: `/projects/${projectId}/environments/${environmentId}/credentials/${credentialId}`,
          })
          return
        }

        if (returnTo) {
          navigate({ to: returnTo as any })
          return
        }

        if (isDefined(response?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/credentials/${response.id}`,
          })
        } else {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/credentials`,
          })
        }
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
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
