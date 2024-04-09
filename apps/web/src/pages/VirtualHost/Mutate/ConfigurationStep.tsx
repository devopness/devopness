import React, { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import type { UnpackNestedValue, NestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { RootDirectoryPrefix } from './styled'
import { Input, Label, Select, Text } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import { resourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useFormValues } from 'src/hooks/useFormValues'
import { useApplications } from 'src/services/hooks/applications'
import type { useVirtualHost } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type ConfigurationStepFormData = {
  application?: NestedValue<OptionProps<number | 'redirect'>>
  root_directory: string
  forward_server_address: string
}

type ConfigurationStepPageProps = {
  environmentId: RouteParams['environmentId']
  virtualHost: ReturnType<typeof useVirtualHost>['data']
}

const ADD_NEW_APPLICATION = {
  icon: 'add',
  label: `Create a new ${resourceTypePluralToHumanReadable['applications'].toLowerCase()}`,
  value: 'redirect',
  isCreateLink: true,
} as const satisfies OptionProps<'redirect'>

const RESOURCE_TYPE =
  resourceTypePluralToHumanReadable['virtual-hosts'].toLowerCase()

function ConfigurationStep({
  virtualHost,
  environmentId,
}: ConfigurationStepPageProps) {
  const { formState, control, register } =
    useFormContext<ConfigurationStepFormData>()
  const { data, isLoading: isLoadingApplications } = useApplications({
    environmentId: isDefined(virtualHost) ? undefined : int(environmentId),
  })

  const applicationOptions = useMemo(
    () => [
      ...data.map(({ id, name }) => ({ label: name, value: id })),
      ADD_NEW_APPLICATION,
    ],
    [
      data,
    ]
  )

  const formValues = useFormValues<ConfigurationStepFormData>()

  if (formValues.application?.value === 'redirect') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/:resourceType/add',
          '../..',
          'applications',
          'add',
        ])}
      />
    )
  }

  const application = formValues.application

  const applicationName =
    isDefined(application) && application.value !== 'redirect'
      ? application.label
      : '<default>'

  return (
    <>
      <Text
        title={`Configure ${resourceTypePluralToHumanReadable['virtual-hosts']} settings`}
        subTitle={`
          Configure the application, address, and directory for your ${RESOURCE_TYPE}
          to customize its functionality according to your needs.
        `}
      />

      <Label
        key="application_label"
        value="Application"
        help
        helpValue={`The application from the current environment associated with this ${RESOURCE_TYPE}.`}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            NonNullable<
              UnpackNestedValue<ConfigurationStepFormData['application']>
            >['value']
          >
            isClearable
            inputref={ref}
            options={applicationOptions}
            error={formState.errors?.application}
            readOnly={isDefined(virtualHost)}
            isLoading={isLoadingApplications}
            shouldAutoSelectSingleOption={false}
            {...controllerProps}
          />
        )}
        key="application"
        name="application"
        defaultValue={
          isDefined(virtualHost) && 'application' in virtualHost
            ? {
                label: (
                  virtualHost.application as SdkModels.ApplicationRelation
                ).name,
                value: (
                  virtualHost.application as SdkModels.ApplicationRelation
                ).id,
              }
            : null
        }
      />

      <Label
        key="root_directory_label"
        value="Root directory"
        help
        helpValue={`The directory path within the application where ${RESOURCE_TYPE} files will be stored.`}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <RootDirectoryPrefix>{`${applicationName} /`}</RootDirectoryPrefix>
        <div style={{ flex: '1' }}>
          <Input
            type="text"
            key="root_directory"
            name="root_directory"
            placeholder="public"
            error={formState.errors?.root_directory}
            inputref={register({ required: true })}
            defaultValue={virtualHost?.root_directory}
          />
        </div>
      </div>

      <Label
        key="forward_server_address_label"
        value="Forward server address"
        help
        helpValue="The server address to forward requests to. This could be an IP address or URL."
      />
      <Input
        type="text"
        key="forward_server_address"
        name="forward_server_address"
        placeholder="http://localhost:3000"
        error={formState.errors?.forward_server_address}
        inputref={register({ required: true })}
        defaultValue={virtualHost?.forward_server_address}
      />
    </>
  )
}

export type { ConfigurationStepFormData }
export { ConfigurationStep }
