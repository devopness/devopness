import React, { useEffect, useMemo } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'

import type { OptionProps } from 'src/components/Forms'
import { Text, Input, Label, Select } from 'src/components/Forms'
import { useFormValues } from 'src/hooks/useFormValues'
import { useRepositoriesBySourceProvider } from 'src/services/hooks/repositoriesBySourceProvider'
import useSourceProviders from 'src/services/hooks/sourceProviders'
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

function RepositoryStep({ application }: RepositoryStepPageProps) {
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
    useSourceProviders(isDefined(application) ? undefined : 1)

  const {
    data: currentSourceProviderRepositories,
    isLoading: isLoadingRepositories,
  } = useRepositoriesBySourceProvider(
    !isDefined(application) &&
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

  const { formState, control, register, setValue } =
    useFormContext<RepositoryStepFormData>()

  useEffect(() => {
    if (!isDefined(application)) return

    if (application.source_provider) {
      const { provider, provider_human_readable, provider_user_nickname } =
        application.source_provider

      setValue('source_provider', {
        icon: provider,
        label: `${provider_human_readable} (${provider_user_nickname})`,
        value: application.source_provider,
      })
    }

    setValue('repository', {
      label: `${application.repository} (${application.repository_owner})`,
      value: application.repository,
    })

    const applicationType = APPLICATION_TYPE.find(
      ({ value }) => value === application.type
    )

    if (applicationType) {
      setValue('application_type', applicationType)
    }

    if (application.type === SdkModels.ApplicationType.Web) {
      setValue('domain_name', application.domain_name)
    } else {
      setValue('name', application.name)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    application,
  ])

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
        To create an application on devopness you need to grant access
        to your code provider account with the desired repository of your solution.
      `}
      />

      <Label
        key="source_provider_label"
        value="Source provider"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<
              RepositoryStepFormData['source_provider']
            >['value']
          >
            inputref={ref}
            options={sourceProviders}
            error={formState.errors?.source_provider}
            readOnly={isDefined(application)}
            isLoading={!isDefined(application) && isLoadingUserSourceProviders}
            {...controllerProps}
          />
        )}
        key="source_provider"
        name="source_provider"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="repository_label"
        value="Repository"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<RepositoryStepFormData['repository']>['value']
          >
            inputref={ref}
            options={repositories}
            error={formState.errors?.repository}
            readOnly={isDefined(application)}
            isLoading={!isDefined(application) && isLoadingRepositories}
            {...controllerProps}
          />
        )}
        key="repository"
        name="repository"
        rules={{ required: true }}
        defaultValue={null}
      />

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
        defaultValue={null}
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
        />
      )}
    </>
  )
}

export type { RepositoryStepFormData }
export { RepositoryStep }
