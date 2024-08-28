import React, { useEffect, useMemo } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useParams } from '@reach/router'

import type { ProvisionSettingsStepFormData } from './Forms/ProviderProvisionSettingsForm'
import { Img } from './styled'
import addServerImage from 'src/assets/images/add-server-image.png'
import type { OptionProps } from 'src/components/Forms'
import { Text, Label, Select, Illustration } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import {
  resourceTypeHumanReadable as label,
  SELF_HOSTED_SERVER_ICON_COLOR,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useCredentials } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
  resourceType: 'credential',
})

type CredentialStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential_id?: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentials>['data'][number]['id']
      | (typeof ADD_NEW_CREDENTIAL)['value']
    >
  >
} & ProvisionSettingsStepFormData

function CredentialStep() {
  const { environmentId } = useParams<Pick<RouteParams, 'environmentId'>>()

  const { formState, control, register, setValue, clearErrors, trigger } =
    useFormContext<CredentialStepFormData>()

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
  const { data: credentials } = useCredentials({
    environmentId: isDefined(credential_provider)
      ? int(environmentId)
      : undefined,
    type: 'cloud_provider',
    provider: credential_provider?.value,
  })

  const credentialOptions = useMemo(
    () => [
      ...credentials.map((credential) => ({
        value: credential.id,
        label: credential.name,
      })),
      ADD_NEW_CREDENTIAL,
    ],
    [
      credentials,
    ]
  )

  const isCredentialDefined = isDefined(credential_id?.value)
  const isCredentialProviderDefined = isDefined(credential_provider?.value)
  const doesOptionsIncludesSelectedCredential = isDefined(
    credentialOptions.find(({ value }) => value === credential_id?.value)
  )

  if (
    isCredentialDefined &&
    isCredentialProviderDefined &&
    !doesOptionsIncludesSelectedCredential
  ) {
    setValue('credential_id', null)
  }

  useEffect(() => {
    register('credential_provider', {
      required: true,
    })
  }, [
    register,
  ])

  if (credential_id?.value === 'add-credential') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/applications/add',
          '../..',
          'credentials',
          'add',
        ])}
      />
    )
  }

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
        data={credentialProviderOptions}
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
        }}
      />

      {!isLoadingCredentialProviders &&
        isDefined(credential_provider) &&
        credential_provider.value !==
          SdkModels.StaticCloudProviderCode.SelfHosted && (
          <>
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
                  {...controllerProps}
                />
              )}
              key="credential_id"
              name="credential_id"
              placeholder="Select..."
              rules={{ required: true }}
              defaultValue={null}
            />
          </>
        )}
    </>
  )
}

export type { CredentialStepFormData }
export { CredentialStep }
