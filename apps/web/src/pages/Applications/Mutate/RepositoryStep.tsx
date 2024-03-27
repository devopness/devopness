import React, { useMemo, useState } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'

import { getOwnerRepoFromUrl } from './getOwnerRepoFromUrl'
import Button, { ButtonType } from 'src/components/Button'
import type { OptionProps } from 'src/components/Forms'
import { Text, Input, Label, Select } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useRepositoriesBySourceProvider } from 'src/services/hooks/repositoriesBySourceProvider'
import { fetcher as fetchRepository } from 'src/services/hooks/repository'
import { useSourceProviders } from 'src/services/hooks/sourceProviders'
import { isDefined } from 'src/utils/type-guards'

type RepositoryStepFormData = {
  source_provider: NestedValue<
    OptionProps<
      | {
          id: number
          provider: string
          user_id: number
          created_at: string
          updated_at: string
          provider_user_nickname: string
          provider_human_readable: string
        }
      | 'redirect'
    >
  >
  repository: NestedValue<OptionProps<string>>
  application_type: NestedValue<OptionProps<SdkModels.ApplicationType>>
  domain_name?: string
  name: string
}

interface RepositoryStepPageProps {
  application: SdkModels.Application | undefined
}

const APPLICATION_TYPE: UnpackNestedValue<
  RepositoryStepFormData['application_type']
>[] = [
  { label: 'Web', value: SdkModels.ApplicationType.Web },
  { label: 'Non-Web', value: SdkModels.ApplicationType.NonWeb },
]

const ADD_NEW_SOURCE_PROVIDER: Readonly<OptionProps<'redirect'>> = {
  icon: 'add',
  label: 'Connect a new source provider account',
  value: 'redirect',
  isCreateLink: true,
}

function validateRepositoryFormat(field: { label: string }) {
  return (
    field.label.match(/[\w\.]+\/[\w\.]+/) ||
    'repository does not match "owner/repository" format'
  )
}

function doesRepositoryExistOnSourceProvider(
  source_provider:
    | UnpackNestedValue<RepositoryStepFormData>['source_provider']
    | undefined
) {
  return async (field: { value: string }) => {
    if (!isDefined(source_provider)) return true
    if (source_provider.value === 'redirect') return true

    try {
      await fetchRepository(
        '',
        field.value.split('/').at(1) ?? '',
        field.value.split('/').at(0) ?? '',
        source_provider.value.id
      )

      return true
    } catch (error) {
      return `repository "${field.value}" not found in ${source_provider.value.provider_human_readable}`
    }
  }
}

function RepositoryStep({ application }: RepositoryStepPageProps) {
  const [
    isSourceProviderFieldReadOnly,
    setIsSourceProviderFieldReadOnly,
  ] = useState(isDefined(application))

  const [
    showSourceProviderEditWarningMessage,
    setShowSourceProviderEditWarningMessage,
  ] = useState(false)

  const { application_type, source_provider } =
    useFormValues<Partial<RepositoryStepFormData>>()

  const isWeb = [
    application?.type,
    application_type?.value,
  ].includes(SdkModels.ApplicationType.Web)

  /**
   * TODO: Handle paginated data fetching for select
   */
  const { data: userSourceProviders, isLoading: isLoadingUserSourceProviders } =
    useSourceProviders({ shouldFetch: !isSourceProviderFieldReadOnly })

  const {
    data: currentSourceProviderRepositories,
    isLoading: isLoadingRepositories,
  } = useRepositoriesBySourceProvider(
    !isSourceProviderFieldReadOnly &&
      isDefined(source_provider) &&
      source_provider.value !== 'redirect'
      ? source_provider.value.id
      : undefined
  )

  const repositories = useMemo(
    () =>
      currentSourceProviderRepositories.map((repository) => ({
        label: `${repository.full_name} (${repository.user_name})`,
        value: repository.full_name,
      })),
    [
      currentSourceProviderRepositories,
    ]
  )

  const sourceProviders = useMemo(() => {
    if (!isDefined(userSourceProviders)) return []

    const formattedProviders = userSourceProviders.map((sourceProvider) => ({
      icon: sourceProvider.provider,
      label: `${sourceProvider.provider_human_readable} (${sourceProvider.provider_user_nickname})`,
      value: sourceProvider,
    }))

    return [
      ...formattedProviders,
      ADD_NEW_SOURCE_PROVIDER,
    ]
  }, [
    userSourceProviders,
  ])

  const { formState, control, register, setValue, clearErrors, trigger } =
    useFormContext<RepositoryStepFormData>()

  if (source_provider?.value === 'redirect') {
    return (
      <Redirect
        noThrow
        to="/profile/source-providers/"
      />
    )
  }

  return (
    <>
      <Text
        title="Connect your code!"
        subTitle={`
        Grant access to your code provider account containing the desired
        repository of your solution to create an application on Devopness.
      `}
      />

      <ConditionalComponent condition={showSourceProviderEditWarningMessage}>
        <div style={{ paddingTop: '1rem' }}>
          <ReviewContentComponent
            icon="warningCloud"
            iconColor={getColor('tailwind.yellow.600')}
            backgroundColor={getColor('tailwind.yellow.200')}
            prefix="WARNING:"
            content={`
              After changing the application source provider account or repository,
               remember to redeploy the application and its resources.
               This ensures that all dependent resources (cronjobs, daemons, pipelines,
               virtual hosts) can keep their references to directories and files from
               the updated application repository.`}
          />
        </div>
      </ConditionalComponent>
      <Label
        key="source_provider_label"
        value="Source provider account"
        help
        helpValue="The source provider account used to fetch repository details"
      />
      <div style={{ display: 'flex', gap: '0.625rem' }}>
        <Controller
          control={control}
          render={({ ref, onChange, ...controllerProps }) => (
            <Select<
              UnpackNestedValue<
                RepositoryStepFormData['source_provider']
              >['value']
            >
              inputref={ref}
              options={sourceProviders}
              error={formState.errors?.source_provider}
              readOnly={isSourceProviderFieldReadOnly}
              isLoading={isLoadingUserSourceProviders}
              onChange={async (e) => {
                // await onChange is needed to trigger repository
                // validation with the updated source provider value
                await (onChange(e) as unknown as Promise<void>)
                clearErrors('repository')
                await trigger('repository')
              }}
              {...controllerProps}
            />
          )}
          key="source_provider"
          name="source_provider"
          rules={{ required: true }}
          defaultValue={
            isDefined(application)
              ? {
                  icon: application.source_provider.provider,
                  label: `${application.source_provider.provider_human_readable} (${application.source_provider.provider_user_nickname})`,
                  value: application.source_provider,
                }
              : null
          }
        />
        <ConditionalComponent condition={isDefined(application)}>
          <Button
            type="button"
            style={{
              borderColor: getColor('tailwind.gray.250'),
              backgroundColor: getColor('tailwind.blue.25'),
            }}
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => {
              setIsSourceProviderFieldReadOnly(false)
              setShowSourceProviderEditWarningMessage(true)
            }}
          >
            {iconLoader('edit', 18, getColor('tailwind.gray.375'))}
          </Button>
        </ConditionalComponent>
      </div>

      <Label
        key="repository_label"
        value="Repository"
        help
        helpValue={`
          The URL or the full name of a source provider repository
           (owner/repository) containing the application source code
        `}
      />
      <div style={{ display: 'flex', gap: '0.625rem' }}>
        <Controller
          control={control}
          render={({ ref, onChange, ...controllerProps }) => (
            <Select<
              UnpackNestedValue<RepositoryStepFormData['repository']>['value']
            >
              noOptionsMessage={
                !isDefined(source_provider)
                  ? 'No options, please select a source provider'
                  : undefined
              }
              placeholder={`${
                isDefined(source_provider) &&
                source_provider.value !== 'redirect'
                  ? source_provider.value.provider_human_readable
                  : ''
              } owner/repository or paste a repository URL`}
              inputref={ref}
              options={repositories}
              error={formState.errors?.repository}
              isLoading={
                isDefined(source_provider) &&
                source_provider.value !== 'redirect' &&
                isLoadingRepositories
              }
              isCreatable={true}
              formatCreateLabel={(inputLabel: string) => {
                try {
                  return getOwnerRepoFromUrl(inputLabel)
                } catch (error) {
                  return inputLabel
                }
              }}
              onChange={(e) => {
                clearErrors('repository')
                onChange(e)
              }}
              onCreateOption={(inputLabel: string) => {
                try {
                  const formattedUrl = getOwnerRepoFromUrl(inputLabel)
                  setValue('repository', {
                    label: formattedUrl,
                    value: formattedUrl,
                  })
                } catch (error) {
                  setValue('repository', {
                    label: inputLabel,
                    value: inputLabel,
                  })
                } finally {
                  clearErrors('repository')
                }
              }}
              {...controllerProps}
              readOnly={isSourceProviderFieldReadOnly}
            />
          )}
          key="repository"
          name="repository"
          rules={{
            required: true,
            validate: {
              checkFormat: validateRepositoryFormat,
              checkOnSourceProvider:
                doesRepositoryExistOnSourceProvider(source_provider),
            },
          }}
          defaultValue={
            isDefined(application)
              ? {
                  label: `${application.repository} (${application.repository_owner})`,
                  value: application.repository,
                }
              : null
          }
        />
        <ConditionalComponent condition={isDefined(application)}>
          <Button
            type="button"
            style={{
              borderColor: getColor('tailwind.gray.250'),
              backgroundColor: getColor('tailwind.blue.25'),
            }}
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => {
              setIsSourceProviderFieldReadOnly(false)
              setShowSourceProviderEditWarningMessage(true)
            }}
          >
            {iconLoader('edit', 18, getColor('tailwind.gray.375'))}
          </Button>
        </ConditionalComponent>
      </div>

      <Label
        key="application_type_label"
        value="Application Type"
        help
        helpValue={`
        If you want your application to be accessible on the Web,
        Devopness will provide the installation of a web server on
        the selected servers that will be accessible from a domain
        name of your choice.
      `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<
              RepositoryStepFormData['application_type']
            >['value']
          >
            inputref={ref}
            options={APPLICATION_TYPE}
            error={formState.errors?.application_type}
            readOnly={isDefined(application)}
            {...controllerProps}
          />
        )}
        key="application_type"
        name="application_type"
        rules={{ required: true }}
        defaultValue={
          isDefined(application)
            ? APPLICATION_TYPE.find(({ value }) => value === application.type)
            : null
        }
      />

      <Label
        key="domain_name_label"
        value={isWeb ? 'Domain-name' : 'Name'}
      />
      {isWeb ? (
        <Input
          type="text"
          key="domain_name"
          name="domain_name"
          placeholder="www.myawesomewebsite.com"
          error={formState.errors?.domain_name}
          inputref={register({ required: true })}
          readOnly={isDefined(application)}
          defaultValue={application?.domain_name}
        />
      ) : (
        <Input
          type="text"
          key="name"
          name="name"
          placeholder="My Awesome Web site"
          error={formState.errors?.name}
          inputref={register({ required: true })}
          readOnly={isDefined(application)}
          defaultValue={application?.name}
        />
      )}
    </>
  )
}

export type { RepositoryStepFormData }
export { RepositoryStep }
