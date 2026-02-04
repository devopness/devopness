import React, { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Label } from '@devopness/ui-react'
import { useStaticCredential } from '@hooks/static'
import { useParams } from '@reach/router'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Illustration, Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValues } from 'src/hooks/useFormValues'
import { useCredentials } from 'src/services/hooks/credentials'
import type { useNetwork } from 'src/services/hooks/network/network'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { MutateNetworkParams } from '.'
import { addNetworkImage } from '.'
import type { RegionStepFormData } from './RegionStep'
import { Img } from './styled'

// TODO: Validate that this constant is not duplicated after reaching this page migration
const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
  resourceType: 'credential',
})

type CredentialStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentials>['data'][number]['id']
      | ReturnType<typeof buildAddNewResourceTypeOption>['value']
    >
  >
} & RegionStepFormData

type CredentialStepProps = {
  network: ReturnType<typeof useNetwork>['data']
}

function CredentialStep({ network }: CredentialStepProps) {
  const { environmentId } =
    useParams<Pick<MutateNetworkParams, 'environmentId'>>()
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

  const { data: credentials } = useCredentials({
    environmentId: int(environmentId),
    type: 'cloud_provider',
    provider: credentialProvider?.value,
  })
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

  if (
    isDefined(networkProviderOptions.at(0)) &&
    credentialProvider?.value !== networkProviderOptions.at(0)?.value
  ) {
    setValue('credential_provider', networkProviderOptions.at(0))
  }

  if (credential?.value === 'add-credential') {
    return (
      <Redirect
        to={
          isNetworkCredentialDefined
            ? joinPaths([
                location.pathname as '/projects/:id/environments/:id/networks/:id/edit',
                '../../..',
                'credentials',
                'add',
              ])
            : joinPaths([
                location.pathname as '/projects/:id/environments/:id/networks/add',
                '../..',
                'credentials',
                'add',
              ])
        }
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
            isDisabled={!shouldEnableCredentialSelect}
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
    </>
  )
}

export { CredentialStep }
export type { CredentialStepFormData }
