import React, { useEffect, useMemo, useState } from 'react'
import NoLinkedCredentialInfoBanner from '@components/Credentials/NoLinkedCredentialInfoBanner'
import type { OptionProps } from '@components/Forms'
import { Illustration, Select, Text } from '@components/Forms'
import { RadioInput } from '@components/Forms/Input/RadioSelectCards'
import { SdkModels } from '@devopness/sdk-js'
import { Label } from '@devopness/ui-react'
import { useStaticCredential } from '@hooks/static'
import { useLocation, useParams } from '@tanstack/react-router'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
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
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { ProvisionSettingsStepFormData } from './Forms/ProviderProvisionSettingsForm'
import { Img } from './styled'

const addServerImage = getImageAssetURLFor('add-server-image.png')

type CredentialStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential_id?: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentialEnvironmentLink>['data'][number]['id']
      | ReturnType<typeof buildAddNewResourceTypeOption>['value']
    >
  >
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

  // Clear the error on credential field if the current selected provider is SelfHosted,
  // because self-hosted provider does not require a credential to create a new server
  useEffect(() => {
    if (
      credentialProvider?.value === SdkModels.StaticCloudProviderCode.SelfHosted
    ) {
      setValue('credential_id', null)
      clearErrors('credential_id')
    } else if (formState.errors?.credential_id) {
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
        typeof RadioInput
      >['data'],
    [
      staticCredentialData,
    ]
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
  }, [
    credentials,
    credentialProvider?.label,
  ])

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
  }, [
    register,
  ])

  const { pathname } = useLocation()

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

  return (
    <>
      <Text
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
      <RadioInput
        data={
          isDefined(credential)
            ? [
                {
                  label: credential.provider.code_human_readable,
                  value: credential.provider.code,
                  icon: credential.provider.code,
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
          checked: isDefined(credential) || undefined,
          disabled: isDefined(credential) || undefined,
        }}
      />

      <Label value="Credential" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            NonNullable<
              UnpackNestedValue<CredentialStepFormData['credential_id']>
            >['value']
          >
            inputref={ref}
            options={credentialOptions}
            error={formState.errors?.credential_id}
            isClearable
            readOnly={isDefined(credential)}
            isDisabled={shouldDisableCredentialSelector}
            shouldAutoSelectSingleOption={shouldEnableCredentialInput}
            {...controllerProps}
          />
        )}
        key="credential_id"
        name="credential_id"
        placeholder="Select..."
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
export type { CredentialStepFormData }
