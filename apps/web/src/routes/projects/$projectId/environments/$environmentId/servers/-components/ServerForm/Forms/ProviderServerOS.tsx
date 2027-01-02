import { useEffect } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import {
  getColor,
  getFont,
  getOpacity,
  Input,
  Label,
  ViewDetailsContent,
  FormText,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form'
import { FieldWrapper, MultipleFieldWrapper } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getRandomCharacters } from 'src/helpers/random'
import { useFormValues } from 'src/hooks/useFormValues'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { textDefinitions } from 'src/utils/textDefinitions'
import { isDefined } from 'src/utils/typeGuards'

import type { FormData } from '..'

type ServerOsStepFormData = {
  server_os: OptionProps<string> | null
  name: string
  os_version_code: OptionProps<SdkModels.CloudOsVersionCode> | null
}

const SERVER_NAME_RANDOM_SUFFIX = getRandomCharacters('charactersAndNumbers')

function ProviderServerOS() {
  const { projectId, environmentId } = useParams({ strict: false })

  const { formState, register, control, getValues, setValue } =
    useFormContext<FormData>()
  const {
    cloud_service: cloudService,
    credential_provider: credentialProvider,
    name: serverName,
    server_os: serverOs,
  } = useFormValues<FormData>()

  const { credentialCloudService } = useEnvironmentCredentialSettings({
    environmentId: int(environmentId),
    provider: credentialProvider?.value,
    resourceType: 'server',
  })
  const { data: project } = useProject(int(projectId))
  const { data: environment } = useEnvironment(int(environmentId))
  const { convertToHostname } = useServers({
    environmentId: undefined,
  })

  const operatingSystemList =
    credentialCloudService?.resource_types?.find(
      ({
        devopness_resource_type,
      }: SdkModels.CloudProviderServiceResourceType) =>
        devopness_resource_type === 'server'
    )?.os ?? []

  const supportedOsVersions =
    operatingSystemList.find(
      (item: SdkModels.OperatingSystem) => serverOs?.value === item.code
    )?.supported_versions ?? []

  useEffect(() => {
    if (supportedOsVersions.length > 0) {
      const defaultOsVersion = supportedOsVersions[0]
      if (!isDefined(defaultOsVersion.os_version_code)) return

      setValue(
        'os_version_code',
        {
          label: defaultOsVersion.name,
          value: defaultOsVersion.os_version_code,
        },
        { shouldValidate: true }
      )
    }
  }, [supportedOsVersions, setValue])

  /* if (
    isDefined(credentialCloudService) &&
    credentialCloudService?.code !== cloudService?.value
  ) {
    setValue('cloud_service', {
      label: credentialCloudService.name,
      value: credentialCloudService.code,
    })
  } */

  const defaultServerName =
    isDefined(project) && isDefined(environment)
      ? `${project.name} ${environment.name} ${SERVER_NAME_RANDOM_SUFFIX}`
      : undefined

  // The project and environment can load after the field is registered. By then
  // react-hook-form no longer reads `defaultValue`, so set the suggested name here.
  useEffect(() => {
    if (!isDefined(defaultServerName) || getValues('name')) return

    setValue('name', defaultServerName, { shouldValidate: true })
  }, [defaultServerName, getValues, setValue])

  useEffect(() => {
    register('cloud_service')
  }, [register])

  useEffect(() => {
    if (
      isDefined(credentialCloudService) &&
      credentialCloudService?.code !== cloudService?.value
    ) {
      setValue('cloud_service', {
        label: credentialCloudService.name,
        value: credentialCloudService.code,
      })
    }

    return () => {}
  }, [credentialCloudService, cloudService?.value])

  return (
    <>
      <FormText
        title={`Choose an operating system (OS) and name the ${label.server}`}
        subTitle={`
          Select the operating system version to be used on the new ${label.server} and give the ${label.server}
          a name to uniquely identify it in the cloud provider.`}
      />
      <MultipleFieldWrapper>
        <FieldWrapper size={35}>
          <Label
            value={`${label.server} OS`}
            helpValue={`The Operating System distribution version used in the ${label.server}/Virtual machine instance.`}
          />
          <Controller
            control={control}
            render={({ field, fieldState }) => (
              <Select<string>
                options={operatingSystemList.map(
                  ({ code, name }: SdkModels.OperatingSystem) => ({
                    label: name,
                    value: code,
                    icon: code,
                  })
                )}
                error={fieldState.error ?? formState.errors?.server_os}
                {...field}
              />
            )}
            key="server_os"
            name="server_os"
            rules={{
              required: true,
            }}
            defaultValue={null}
          />
        </FieldWrapper>
        <FieldWrapper size={60}>
          <Label
            value="OS version"
            helpValue={`OS Version impacts in software compatibility, performance and updates. Choose based on your needs and support lifecycle.`}
          />
          <Controller
            control={control}
            render={({ field, fieldState }) => (
              <Select<SdkModels.CloudOsVersionCode>
                options={supportedOsVersions
                  .filter(
                    (
                      version
                    ): version is SdkModels.OperatingSystemVersion & {
                      os_version_code: SdkModels.CloudOsVersionCode
                    } => isDefined(version.os_version_code)
                  )
                  .map(({ os_version_code, name }) => ({
                    label: name,
                    value: os_version_code,
                  }))}
                error={fieldState.error ?? formState.errors?.os_version_code}
                {...field}
              />
            )}
            key="os_version_code"
            name="os_version_code"
            rules={{
              required: true,
            }}
            defaultValue={null}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>

      <Label
        value={textDefinitions.input.name.label}
        helpValue={`
          The name of your ${label.server}.
          We recommend using the following format: \`${label.project} name + ${label.environment} name\`.
          Adding a suffix can help ensure uniqueness.
          This is a naming suggestion, you can choose the name as you prefer.
        `}
      />
      <Input
        type="text"
        error={formState.errors?.name}
        {...register('name', {
          required: true,
        })}
        defaultValue={defaultServerName}
      />
      {/** Spacer */}
      <div
        style={{
          height: '0.5rem',
        }}
      />
      <ViewDetailsContent
        label="Hostname"
        value={
          <span
            style={{
              color: getOpacity(getColor('blue.800'), 0.5),
              fontFamily: getFont('roboto'),
              fontSize: '13px',
            }}
          >
            {convertToHostname(serverName ?? '')}
          </span>
        }
        tooltip={{
          label: `
            The hostname set in the Linux operating system to uniquely identify the ${label.server}.
            Hostname is automatically generated from the \`Name\` field as it must not
            contain spaces, underscores, accented characters, or uppercase letters.
          `,
        }}
      />
    </>
  )
}

export type { ServerOsStepFormData }
export default ProviderServerOS
