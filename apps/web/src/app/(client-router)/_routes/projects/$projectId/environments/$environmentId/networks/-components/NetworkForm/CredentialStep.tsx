import { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Label } from '@devopness/ui-react'
import { useStaticCredential } from '@hooks/static'
import { useLocation } from '@tanstack/react-router'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import NoLinkedCredentialInfoBanner from 'src/components/Credentials/NoLinkedCredentialInfoBanner'
import type { OptionProps } from 'src/components/Forms'
import { Illustration, Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValues } from 'src/hooks/useFormValues'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials'
import type { useNetwork } from 'src/services/hooks/network/network'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { addNetworkImage } from './index'
import type { RegionStepFormData } from './RegionStep'
import { Img } from './styled'

type CredentialStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentialEnvironmentLink>['data'][number]['id']
      | ReturnType<typeof buildAddNewResourceTypeOption>['value']
    >
  >
} & RegionStepFormData

type CredentialStepProps = {
  network: ReturnType<typeof useNetwork>['data']
  projectId: number
  environmentId: number
  organizationSlug?: string
}

function CredentialStep({
  network,
  projectId,
  environmentId,
  organizationSlug,
}: CredentialStepProps) {
  const {
    register,
    control,
    formState,
    setValue,
    clearErrors,
    trigger,
    watch,
  } = useFormContext<CredentialStepFormData>()
  const { credential_provider: credentialProvider, credential } =
    useFormValues<CredentialStepFormData>()
  const {
    data: staticCredentialData,
    isLoading: isLoadingCredentialProviders,
  } = useStaticCredential()

  const selectedCredentialProvider = watch('credential_provider')

  const isNetworkCredentialDefined = isDefined(network?.credential)
  const isCredentialProviderSelected = isDefined(credentialProvider?.value)
  const shouldEnableCredentialSelect =
    (isNetworkCredentialDefined ? !isLoadingCredentialProviders : true) &&
    isCredentialProviderSelected
  const networkProviderOptions = [
    network?.credential,
  ]
    .filter(isDefined)
    .map(({ provider }) => ({
      label: provider.code_human_readable,
      value: provider.code,
      icon: provider.code,
    }))
  const credentialProviderOptions = useMemo(
    () =>
      (staticCredentialData?.supported_providers
        .filter(
          ({ code }) => code !== SdkModels.StaticCloudProviderCode.SelfHosted
        )
        .filter(({ type }) => type === 'cloud_provider')
        .map(({ code, name }) => ({
          value: code,
          label: name,
          icon: code,
        })) ?? []) satisfies React.ComponentPropsWithoutRef<
        typeof RadioInput
      >['data'],
    [
      staticCredentialData,
    ]
  )

  const { data: credentials, isValidating: isValidatingCredentials } =
    useCredentialEnvironmentLink({
      environmentId: environmentId,
      type: 'cloud_provider',
      provider: credentialProvider?.value,
    })
  const shouldShowNoLinkedCredentialBanner =
    isCredentialProviderSelected &&
    !isValidatingCredentials &&
    credentials.length === 0
  const shouldDisableCredentialSelector =
    !shouldEnableCredentialSelect || shouldShowNoLinkedCredentialBanner

  const credentialOptions = useMemo(() => {
    const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
      resourceType: 'credential',
      customLabel: `${selectedCredentialProvider?.label} credential` || '',
    })

    return [
      ...credentials.map(({ id, name }) => ({
        value: id,
        label: name,
      })),
      ADD_NEW_CREDENTIAL,
    ]
  }, [
    credentials,
    selectedCredentialProvider?.label,
  ])

  useEffect(() => {
    register('credential_provider', {
      required: true,
    })
  }, [
    register,
  ])

  useEffect(() => {
    if (
      isDefined(networkProviderOptions.at(0)) &&
      credentialProvider?.value !== networkProviderOptions.at(0)?.value
    ) {
      setValue('credential_provider', networkProviderOptions.at(0))
    }
  }, [
    networkProviderOptions,
    credentialProvider?.value,
    setValue,
  ])

  const { pathname } = useLocation()

  if (credential?.value === 'add-credential') {
    return (
      <Redirect
        to={
          isNetworkCredentialDefined
            ? `/projects/${projectId}/environments/${environmentId}/credentials/add`
            : `/projects/${projectId}/environments/${environmentId}/credentials/add`
        }
        search={{
          returnTo: pathname,
          provider: credentialProvider?.value,
        }}
      />
    )
  }

  return (
    <>
      <Text
        title={`Connect to your ${label.cloudProvider}`}
        subTitle="Create custom Virtual Private Clouds (VPCs)"
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label value={label.cloudProvider} />
      <RadioInput
        data={
          isDefined(network?.credential)
            ? networkProviderOptions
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
            setValue('credential', null)
            setValue('region', null)
          },
          checked: isNetworkCredentialDefined || undefined,
          disabled: isNetworkCredentialDefined || undefined,
        }}
      />

      <Label value={label.credential} />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<CredentialStepFormData['credential']>['value']
          >
            inputref={ref}
            options={credentialOptions}
            error={formState.errors?.credential}
            isDisabled={shouldDisableCredentialSelector}
            isClearable
            {...controllerProps}
          />
        )}
        key="credential"
        name="credential"
        rules={{
          required: true,
        }}
        defaultValue={
          isDefined(network?.credential)
            ? {
                label: network.credential.name,
                value: network.credential.id,
              }
            : null
        }
      />
      <NoLinkedCredentialInfoBanner
        projectId={projectId}
        environmentId={environmentId}
        organizationSlug={organizationSlug}
        providerCode={credentialProvider?.value}
        providerName={credentialProvider?.label}
        resourceType="network"
        shouldShow={shouldShowNoLinkedCredentialBanner}
      />
    </>
  )
}

export { CredentialStep }
export type { CredentialStepFormData }
