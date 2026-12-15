import React, { useEffect, useMemo, useRef } from 'react'
import NoLinkedCredentialInfoBanner from '@components/Credentials/NoLinkedCredentialInfoBanner'
import { SdkModels } from '@devopness/sdk-js'
import {
  Label,
  RadioSelectCards,
  FormText,
  Illustration,
  type OptionProps,
  type RadioSelectCardsItem,
  Select,
} from '@devopness/ui-react'
import { useStaticCredential } from '@hooks/static'
import { useLocation, useParams } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form'
import {
  resourceTypeHumanReadable as label,
  SELF_HOSTED_SERVER_ICON_COLOR,
} from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import {
  useCredential,
  useCredentialEnvironmentLink,
} from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined } from 'src/utils/typeGuards'

import type { ProvisionSettingsStepFormData } from './Forms/ProviderProvisionSettingsForm'
import { Img } from './styled'

const addServerImage = getImageAssetURLFor('add-server-image.png')

type CredentialProviderOption = {
  label: string
  value: string
  icon?: RadioSelectCardsItem['icon']
}

type CredentialStepFormData = {
  credential_provider: CredentialProviderOption | null
  credential_id?: OptionProps<
    | ReturnType<typeof useCredentialEnvironmentLink>['data'][number]['id']
    | ReturnType<typeof buildAddNewResourceTypeOption>['value']
  > | null
} & ProvisionSettingsStepFormData

type CredentialStepProps = {
  organizationSlug?: string
}

function CredentialStep({ organizationSlug }: CredentialStepProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const credentialId = int(urlSearchParams.get('credential-id'))
  const { projectId, environmentId } = useParams({ strict: false })
  const parsedProjectId = Number(projectId)
  const parsedEnvironmentId = Number(environmentId)

  const {
    formState,
    control,
    register,
    setValue,
    setError,
    clearErrors,
    watch,
    trigger,
  } = useFormContext<CredentialStepFormData>()

  const credentialProvider = watch('credential_provider')

  const previousCredentialProvider = useRef(credentialProvider?.value)

  // Clear the error on credential field if the current selected provider is SelfHosted,
  // because self-hosted provider does not require a credential to create a new server
  useEffect(() => {
    if (previousCredentialProvider.current === credentialProvider?.value) return

    previousCredentialProvider.current = credentialProvider?.value

    if (
      credentialProvider?.value === SdkModels.StaticCloudProviderCode.SelfHosted
    ) {
      setValue('credential_id', null)
      clearErrors('credential_id')
    } else if (formState.errors.credential_id) {
      trigger('credential_id')
    }
  }, [
    credentialProvider?.value,
    clearErrors,
    setValue,
    trigger,
    formState.errors.credential_id,
  ])

  const { data: credential } = useCredential(credentialId, {
    onSuccess: ({ data: credential }) => {
      setValue('credential_provider', {
        label: credential.provider.code_human_readable,
        value: credential.provider.code,
      })
      setValue('credential_id', {
        label: credential.name,
        value: credential.id,
      })
    },
    onError: ({ status }) => {
      if (status === 404) {
        setError('credential_id', {
          message: `${label.credential} not found`,
        })
      }
    },
  })
  const { credential_id, credential_provider } =
    useFormValues<CredentialStepFormData>()

  const {
    data: staticCredentialData,
    isLoading: isLoadingCredentialProviders,
  } = useStaticCredential()
  const credentialProviderOptions = useMemo(
    () =>
      (staticCredentialData?.supported_providers
        .filter(({ type }) => type === 'cloud_provider')
        .map(({ code, name }) => ({
          value: code,
          label: name,
          icon: {
            name: code,
            color:
              code === SdkModels.StaticCloudProviderCode.SelfHosted
                ? getColor(SELF_HOSTED_SERVER_ICON_COLOR)
                : undefined,
          },
        })) ?? []) satisfies React.ComponentPropsWithoutRef<
        typeof RadioSelectCards
      >['data'],
    [staticCredentialData]
  )
  const { data: credentials, isValidating: isValidatingCredentials } =
    useCredentialEnvironmentLink({
      environmentId:
        isDefined(credential_provider) && !isDefined(credential)
          ? int(environmentId)
          : undefined,
      type: 'cloud_provider',
      provider: credential_provider?.value,
    })

  const credentialOptions = useMemo(() => {
    const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
      resourceType: 'credential',
      customLabel: `${credentialProvider?.label} credential` || '',
    })

    return [
      ...credentials.map((credential) => ({
        value: credential.id,
        label: credential.name,
      })),
      ADD_NEW_CREDENTIAL,
    ]
  }, [credentials, credentialProvider?.label])

  const isCredentialDefined = isDefined(credential_id?.value)
  const isCredentialProviderDefined = isDefined(credential_provider?.value)
  const doesOptionsIncludesSelectedCredential =
    isDefined(credential) ||
    isDefined(
      credentialOptions.find(({ value }) => value === credential_id?.value)
    )

  if (
    isCredentialDefined &&
    isCredentialProviderDefined &&
    !doesOptionsIncludesSelectedCredential
  ) {
    setValue('credential_id', null)
    clearErrors('credential_id')
  }

  useEffect(() => {
    register('credential_provider', {
      required: true,
    })
  }, [register])

  const { pathname } = useLocation()

  const shouldEnableCredentialInput =
    !isDefined(credential) &&
    isDefined(credential_provider) &&
    credential_provider.value !== SdkModels.StaticCloudProviderCode.SelfHosted
  const shouldShowNoLinkedCredentialBanner =
    shouldEnableCredentialInput &&
    credential_provider?.value !==
      SdkModels.StaticCloudProviderCode.SelfHosted &&
    !isValidatingCredentials &&
    credentials.length === 0
  const shouldDisableCredentialSelector =
    !shouldEnableCredentialInput || shouldShowNoLinkedCredentialBanner

  if (credential_id?.value === 'add-credential') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/credentials/add`}
        search={{
          returnTo: pathname,
          provider: credential_provider?.value,
        }}
      />
    )
  }

  return (
    <>
      <FormText
        title={`Create or connect a ${label.server}`}
        subTitle={`"Devopness can automatically provision a ${label.server} on your ${label.cloudProvider} or connect to an existing ${label.server}.`}
      />
      <Illustration>
        <Img src={addServerImage} />
      </Illustration>

      <Label
        key="credential_provider_label"
        value={label.cloudProvider}
        helpValue={`The ${label.cloudProvider} where the ${label.server} will be provisioned`}
      />
      <RadioSelectCards
        data={
          isDefined(credential)
            ? [
                {
                  label: credential.provider.code_human_readable,
                  value: credential.provider.code,
                  icon: credential.provider.code,
                  checked: true,
                },
              ]
            : credentialProviderOptions
        }
        isLoading={isLoadingCredentialProviders}
        error={formState.errors?.credential_provider}
        name="credential_provider"
        inputProps={{
          onChange: ({ target }) => {
            const selectedProvider = credentialProviderOptions.find(
              (provider) => provider.value === target.value
            )

            if (!isDefined(selectedProvider)) return

            setValue('credential_provider', selectedProvider)
            clearErrors('credential_provider')
            trigger('credential_provider')
            setValue('region', null)
            setValue('network', null)
            setValue('subnet', null)
            setValue('instance', null)
            setValue('storage_size', null)
          },
          disabled: isDefined(credential) || undefined,
        }}
      />

      <Label value="Credential" />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Select<
              NonNullable<CredentialStepFormData['credential_id']>['value']
            >
              options={credentialOptions}
              error={fieldState.error ?? formState.errors?.credential_id}
              isClearable
              isReadOnly={isDefined(credential)}
              isDisabled={shouldDisableCredentialSelector}
              shouldAutoSelectSingleOption={shouldEnableCredentialInput}
              {...field}
            />
            <input
              hidden
              name={field.name}
              value={field.value?.value ?? ''}
              readOnly
              aria-hidden="true"
            />
            {/* Keep a named DOM field so MultiStepForm validates this step before advancing. */}
          </>
        )}
        key="credential_id"
        name="credential_id"
        defaultValue={null}
        rules={{
          required:
            credential_provider?.value !==
            SdkModels.StaticCloudProviderCode.SelfHosted,
        }}
      />

      <NoLinkedCredentialInfoBanner
        projectId={parsedProjectId}
        environmentId={parsedEnvironmentId}
        organizationSlug={organizationSlug}
        providerCode={credential_provider?.value}
        providerName={credential_provider?.label}
        resourceType="server"
        shouldShow={shouldShowNoLinkedCredentialBanner}
      />
    </>
  )
}

export { CredentialStep }
export type { CredentialProviderOption, CredentialStepFormData }
