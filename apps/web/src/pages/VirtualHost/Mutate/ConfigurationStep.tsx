import React, { useMemo, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import type { UnpackNestedValue, NestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { RootDirectoryPrefix } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Input, Label, Select, Text } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import NavigationLink from 'src/components/NavigationLink'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useApplications } from 'src/services/hooks/applications'
import type { useVirtualHost } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type ConfigurationStepFormData = {
  application?: NestedValue<OptionProps<number | 'redirect'>>
  root_directory?: string
  application_listen_address?: string
}

type ConfigurationStepPageProps = {
  environmentId: RouteParams['environmentId']
  virtualHost: ReturnType<typeof useVirtualHost>['data']
}

const ADD_NEW_APPLICATION = {
  icon: 'add',
  label: `Create a new ${formatResourceTypePluralToHumanReadable('applications').toLowerCase()}`,
  value: 'redirect',
  isCreateLink: true,
} as const satisfies OptionProps<'redirect'>

const RESOURCE_TYPE =
  formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()

function ConfigurationStep({
  virtualHost,
  environmentId,
}: ConfigurationStepPageProps) {
  const applicationId = int(
    new URL(location.href).searchParams.get('application-id')
  )
  const [
    isApplicationReadOnly,
    setIsApplicationReadOnly,
  ] = useState(false)

  const [
    isApplicationEditReadOnly,
    setIsApplicationEditReadOnly,
  ] = useState(isDefined(virtualHost))

  const [
    showApplicationEditWarningMessage,
    setShowApplicationEditWarningMessage,
  ] = useState(false)

  const { formState, control, register, setValue, clearErrors } =
    useFormContext<ConfigurationStepFormData>()
  const { data, isLoading: isLoadingApplications } = useApplications({
    environmentId: int(environmentId),
    options: {
      onSuccess: ({ data }) => {
        const defaultApplication = data.find(({ id }) => id === applicationId)

        if (!isDefined(defaultApplication)) return

        setValue('application', {
          label: defaultApplication.name,
          value: defaultApplication.id,
        })
        setIsApplicationReadOnly(true)
      },
    },
  })

  const applicationOptions = useMemo(
    () => [
      ...data.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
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
          location.pathname as `/projects/:id/environments/:id/:resourceType/${'add' | ':id/edit'}`,
          isDefined(virtualHost) ? '../../..' : '../..',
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
        title={`Configure ${formatResourceTypePluralToHumanReadable('virtual-hosts')} settings`}
        subTitle={`
          Configure the application, address, and directory for your ${RESOURCE_TYPE}
          to customize its functionality according to your needs.
        `}
      />

      <ConditionalComponent condition={showApplicationEditWarningMessage}>
        <div
          style={{
            paddingTop: '1rem',
          }}
        >
          <ReviewContentComponent
            icon="cloudWarning"
            iconColor={getColor('amber.500')}
            backgroundColor={getColor('amber.150')}
            noPrefixMargin
            prefix="WARNING:"
            content={`
              After changing the application, remember to redeploy the ${RESOURCE_TYPE}.
               This ensures that all dependent resources (cronjobs, ssl certificates)
               can keep their references to directories and files from the updated
               application.`}
          />
        </div>
      </ConditionalComponent>

      <Label
        key="application_label"
        value="Application"
        isOptional
        helpValue={`The application from the current environment associated with this ${RESOURCE_TYPE}.`}
      />
      <div
        style={{
          display: 'flex',
          gap: '0.625rem',
        }}
      >
        <Controller
          control={control}
          render={({ ref, onChange, ...controllerProps }) => (
            <Select<
              NonNullable<
                UnpackNestedValue<ConfigurationStepFormData['application']>
              >['value']
            >
              isClearable={!isApplicationReadOnly && !isApplicationEditReadOnly}
              inputref={ref}
              options={applicationOptions}
              error={formState.errors?.application}
              isLoading={isLoadingApplications}
              readOnly={isApplicationReadOnly || isApplicationEditReadOnly}
              shouldAutoSelectSingleOption={false}
              onChange={async (e) => {
                // await onChange is needed to trigger repository
                // validation with the updated source provider value
                await (onChange(e) as unknown as Promise<void>)
                clearErrors('root_directory')
                setValue('root_directory', '')
              }}
              {...controllerProps}
            />
          )}
          key="application"
          name="application"
          defaultValue={
            isDefined(virtualHost) &&
            'application' in virtualHost &&
            isDefined(virtualHost.application)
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
        <ConditionalComponent condition={isDefined(virtualHost)}>
          <Button
            type="button"
            style={{
              borderColor: getColor('slate.300'),
              backgroundColor: getColor('gray.200'),
            }}
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => {
              setIsApplicationEditReadOnly((enabled) => !enabled)
              setShowApplicationEditWarningMessage((enabled) => !enabled)
            }}
          >
            {iconLoader('edit', 18, getColor('slate.400'))}
          </Button>
        </ConditionalComponent>
      </div>

      <ConditionalComponent condition={isDefined(application)}>
        <Label
          key="root_directory_label"
          value="Root directory"
          isOptional
          helpValue={`The document root location, within the application directory, that contains the public files to be served when a user visits this ${RESOURCE_TYPE}.`}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <RootDirectoryPrefix>
            <ConditionalWrapper
              condition={
                isDefined(application) && application.value !== 'redirect'
              }
              wrapper={(children) => (
                <NavigationLink
                  isExternalUrl
                  to={
                    isDefined(application) && application.value !== 'redirect'
                      ? joinPaths([
                          location.pathname as `/projects/:id/environments/:id/:resourceType/${':id/edit' | 'add'}`,
                          isDefined(virtualHost) ? '../../..' : '../..',
                          'applications',
                          String(application.value) as ':applicationId',
                        ])
                      : undefined
                  }
                >
                  {children}
                </NavigationLink>
              )}
            >
              {applicationName}
            </ConditionalWrapper>
            {' /'}
          </RootDirectoryPrefix>
          <div
            style={{
              flex: '1',
            }}
          >
            <Input
              type="text"
              key="root_directory"
              name="root_directory"
              placeholder="public"
              error={formState.errors?.root_directory}
              inputref={register()}
              disabled={!isDefined(formValues.application)}
              defaultValue={virtualHost?.root_directory ?? undefined}
            />
          </div>
        </div>

        <Label
          key="application_listen_address_label"
          value="Application listen address"
          isOptional
          helpValue={`
            If the virtual host application runs on background (in a container or started by a daemon),
            the external requests to the virtual host address will be forwarded to the application
            listening address defined here. This can be an IP address or host name.
            Examples: http://127.0.0.1:8000 or http://localhost:3000/some/route/
          `}
        />
        <Input
          type="text"
          key="application_listen_address"
          name="application_listen_address"
          placeholder="http://localhost:3000"
          error={formState.errors?.application_listen_address}
          inputref={register()}
          defaultValue={virtualHost?.application_listen_address ?? undefined}
        />
      </ConditionalComponent>
    </>
  )
}

export type { ConfigurationStepFormData }
export { ConfigurationStep }
