import React, { useMemo, useState } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import Button, { ButtonType } from 'src/components/Button'
import { Text, Label, Input, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import NavigationLink from 'src/components/NavigationLink'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { RootDirectoryPrefix } from 'src/pages/VirtualHost/Mutate/styled'
import { useApplications } from 'src/services/hooks/applications'
import type { useDaemon } from 'src/services/hooks/daemon'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type WorkingDirectoryStepFormData = {
  application?: NestedValue<OptionProps<number | 'redirect'>>
  working_directory?: string | null
}

type WorkingDirectoryStepProps = {
  daemon: ReturnType<typeof useDaemon>['data']
  environmentId: RouteParams['environmentId']
}

const ADD_NEW_APPLICATION = {
  icon: 'add',
  label: `Create a new ${label.application}`,
  value: 'redirect',
  isCreateLink: true,
} as const satisfies OptionProps<'redirect'>

function WorkingDirectoryStep({
  daemon,
  environmentId,
}: WorkingDirectoryStepProps) {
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
  ] = useState(isDefined(daemon))

  const [
    showApplicationEditWarningMessage,
    setShowApplicationEditWarningMessage,
  ] = useState(false)

  const { register, formState, control, setValue, clearErrors } =
    useFormContext<WorkingDirectoryStepFormData>()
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

  const formValues = useFormValues<WorkingDirectoryStepFormData>()

  if (formValues.application?.value === 'redirect') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as `/projects/:id/environments/:id/:resourceType/${'add' | ':id/edit'}`,
          isDefined(daemon) ? '../../..' : '../..',
          'applications',
          'add',
        ])}
      />
    )
  }

  const application = formValues.application

  return (
    <>
      <Text
        title={`Configure ${label.daemon} directory`}
        subTitle={`
          Configure the ${label.application} and directory for your ${label.daemon}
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
              After changing the ${label.application}, remember
              to redeploy the ${label.daemon}. This
              ensures that it can keep the reference
              to the updated ${label.application} directory.
            `}
          />
        </div>
      </ConditionalComponent>

      <Label
        key="application_label"
        value={label.application}
        isOptional
        helpValue={`The ${label.application} from the current ${label.environment} associated with this ${label.daemon}.`}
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
                UnpackNestedValue<WorkingDirectoryStepFormData['application']>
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
                // validation with the updated value
                await (onChange(e) as unknown as Promise<void>)
                clearErrors('working_directory')
                setValue('working_directory', '')
              }}
              {...controllerProps}
            />
          )}
          key="application"
          name="application"
          defaultValue={
            isDefined(daemon?.application)
              ? {
                  label: daemon.application.name,
                  value: daemon.application.id,
                }
              : null
          }
        />
        <ConditionalComponent condition={isDefined(daemon)}>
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

      <Label
        value="Working Directory"
        isOptional={isDefined(application)}
        helpValue={`
          The directory from which the command will be executed.
          If the ${label.daemon} is linked to an ${label.application},
          the working directory is relative to the ${label.application}
          directory.
        `}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <ConditionalComponent condition={isDefined(application)}>
          <RootDirectoryPrefix>
            <ConditionalWrapper
              condition={application?.value !== 'redirect'}
              wrapper={(children) => (
                <NavigationLink
                  isExternalUrl
                  to={
                    isDefined(application) && application.value !== 'redirect'
                      ? joinPaths([
                          location.pathname as `/projects/:id/environments/:id/:resourceType/${'add' | ':id/edit'}`,
                          isDefined(daemon) ? '../../..' : '../..',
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
              {application?.label}
            </ConditionalWrapper>
            {' /'}
          </RootDirectoryPrefix>
        </ConditionalComponent>
        <div
          style={{
            flex: '1',
          }}
        >
          <Input
            type="text"
            key="working_directory"
            name="working_directory"
            placeholder={isDefined(application) ? 'app' : '/app'}
            error={formState.errors?.working_directory}
            inputref={register({
              required: !isDefined(application),
            })}
            defaultValue={daemon?.working_directory ?? ''}
          />
        </div>
      </div>
    </>
  )
}

export type { WorkingDirectoryStepFormData }
export { WorkingDirectoryStep }
