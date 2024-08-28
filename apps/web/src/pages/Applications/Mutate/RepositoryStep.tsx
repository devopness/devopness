import React, { useMemo, useState, useEffect } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { Redirect } from '@reach/router'

import { getOwnerRepoFromUrl } from './getOwnerRepoFromUrl'
import Button, { ButtonType } from 'src/components/Button'
import type { OptionProps } from 'src/components/Forms'
import { Text, Input, Label, Select, Loading } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useApplication } from 'src/services/hooks/application'
import { useCredentials } from 'src/services/hooks/credentials'
import { useRepositoriesByCredential } from 'src/services/hooks/repositoriesBySourceProvider'
import { useRepository } from 'src/services/hooks/repository'
import { useStaticCredential } from 'src/services/hooks/static/credentials'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type RepositoryStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentials>['data'][number]['id']
      | (typeof ADD_NEW_CREDENTIAL)['value']
    >
  >
  repository: NestedValue<OptionProps<string>>
  name: string
}

type RepositoryStepPageProps = {
  application: ReturnType<typeof useApplication>['data']
} & Pick<RouteParams, 'environmentId'>

const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
  resourceType: 'credential',
})

function validateRepositoryFormat(field: { label: string }) {
  return (
    field.label.match(/[\w\.]+\/[\w\.]+/) ||
    'repository does not match "owner/repository" format'
  )
}

function RepositoryStep({
  application,
  environmentId,
}: RepositoryStepPageProps) {
  const [
    isSourceProviderFieldReadOnly,
    setIsSourceProviderFieldReadOnly,
  ] = useState(isDefined(application))

  const [
    showSourceProviderEditWarningMessage,
    setShowSourceProviderEditWarningMessage,
  ] = useState(false)

  const {
    credential,
    credential_provider: credentialProvider,
    repository,
  } = useFormValues<Partial<RepositoryStepFormData>>()

  const defaultApplicationName = isDefined(application)
    ? application.name
    : repository?.value.split('/').at(1)?.toLowerCase() ?? ''

  const { data: staticCredentials, isLoading: isLoadingUserSourceProviders } =
    useStaticCredential({ shouldFetch: !isSourceProviderFieldReadOnly })

  const { data: credentials } = useCredentials({
    environmentId: isDefined(credentialProvider)
      ? int(environmentId)
      : undefined,
    provider: credentialProvider?.value,
    options: {
      onError: (error) => {
        setError('credential_provider', {
          message: error.message,
        })
      },
    },
  })

  const {
    data: currentSourceProviderRepositories,
    isLoading: isLoadingRepositories,
  } = useRepositoriesByCredential({
    credentialId:
      !isSourceProviderFieldReadOnly &&
      isDefined(credential) &&
      credential.value !== 'add-credential'
        ? credential.value
        : undefined,
    options: {
      onError: (error) => {
        setError('credential', {
          message: error.message,
        })
      },
    },
  })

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
  const applicationProviderOptions = [
    application?.credential,
  ]
    .filter(isDefined)
    .map(({ provider }) => ({
      label: provider.code_human_readable,
      value: provider.code,
      icon: provider.code,
    }))

  const sourceProviderOptions = useMemo(() => {
    const userSourceProviders = staticCredentials?.supported_providers.filter(
      ({ type }) => type === 'source_provider'
    )
    if (!isDefined(userSourceProviders)) return []

    return userSourceProviders.map(({ code, name }) => ({
      icon: code,
      label: name,
      value: code,
      defaultChecked: isDefined(credentialProvider)
        ? code === credentialProvider.value
        : undefined,
    })) satisfies React.ComponentPropsWithoutRef<typeof RadioInput>['data']
  }, [
    staticCredentials,
    credentialProvider,
  ])

  const credentialOptions = useMemo(() => {
    const formattedCredentials = credentials.map(({ name, id }) => ({
      label: name,
      value: id,
    }))

    return [
      ...formattedCredentials,
      ADD_NEW_CREDENTIAL,
    ]
  }, [
    credentials,
  ])

  const {
    formState,
    control,
    register,
    setValue,
    clearErrors,
    trigger,
    setError,
  } = useFormContext<RepositoryStepFormData>()

  useRepository({
    shouldFetch:
      !isSourceProviderFieldReadOnly &&
      isDefined(credential) &&
      isDefined(repository),
    credentialId:
      credential?.value !== 'add-credential' ? credential?.value : undefined,
    repository: repository?.value,
    options: {
      onError: () => {
        setError('repository', {
          message: `repository "${repository?.value}" not found in ${credential?.label}`,
        })
      },
      shouldRetryOnError: false,
      revalidateOnFocus: false,
      revalidateIfStale: false,
    },
  })

  useEffect(() => {
    register('credential_provider', {
      required: true,
    })
  }, [
    register,
  ])

  if (
    isDefined(application) &&
    !isDefined(credentialProvider) &&
    applicationProviderOptions.length === 1
  ) {
    setValue('credential_provider', applicationProviderOptions[0])
  }

  if (credential?.value === 'add-credential') {
    return (
      <Redirect
        noThrow
        to={
          isDefined(application)
            ? joinPaths([
                location.pathname as '/projects/:id/environments/:id/applications/:id/edit',
                '../../..',
                'credentials',
                'add',
              ])
            : joinPaths([
                location.pathname as '/projects/:id/environments/:id/applications/add',
                '../..',
                'credentials',
                'add',
              ])
        }
      />
    )
  }

  if (isLoadingUserSourceProviders) {
    return <Loading />
  }

  return (
    <>
      <Text
        title="Connect your code!"
        subTitle={`
          Provide access to your code provider account containing the desired
          repository of your solution to create an ${label.application} on Devopness.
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
              After changing the ${label.application}'s ${label.sourceProvider}, ${label.credential}
               or repository, remember to redeploy the ${label.application} and its resources.
               This ensures that all dependent resources (${label.cronjobs}, ${label.daemons},
               ${label.pipelines}, ${label.virtualHosts}) can keep their references to
               directories and files from the updated ${label.application} repository.
            `}
          />
        </div>
      </ConditionalComponent>

      <Label
        key="credential_provider_label"
        value={label.sourceProvider}
        helpValue={`The ${label.sourceProvider} where the repository is stored`}
      />
      <div style={{ display: 'flex' }}>
        <RadioInput
          data={
            isSourceProviderFieldReadOnly
              ? applicationProviderOptions
              : sourceProviderOptions
          }
          name="credential_provider"
          error={formState.errors?.credential_provider}
          inputProps={{
            onChange: ({ target }) => {
              const selectedCredentialType = sourceProviderOptions.find(
                (provider) => provider.value === target.value
              )

              if (!isDefined(selectedCredentialType)) return

              setValue('credential_provider', selectedCredentialType)
              clearErrors('credential_provider')
              setValue('credential', null)
              clearErrors('credential')
              trigger('credential_provider')
            },
            checked: isSourceProviderFieldReadOnly || undefined,
            disabled: isSourceProviderFieldReadOnly || undefined,
          }}
          style={{ flex: 1 }}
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
        key="credential_label"
        value={label.credential}
        helpValue={`The ${label.sourceProvider} account used to fetch repository details`}
      />
      <div style={{ display: 'flex', gap: '0.625rem' }}>
        <Controller
          control={control}
          render={({ ref, onChange, ...controllerProps }) => (
            <Select<
              UnpackNestedValue<RepositoryStepFormData['credential']>['value']
            >
              inputref={ref}
              options={credentialOptions}
              error={formState.errors?.credential}
              readOnly={
                isSourceProviderFieldReadOnly || !isDefined(credentialProvider)
              }
              isLoading={isLoadingUserSourceProviders}
              isClearable={
                !isSourceProviderFieldReadOnly && isDefined(credentialProvider)
              }
              onChange={async (e) => {
                onChange(e)
                clearErrors('repository')
              }}
              {...controllerProps}
            />
          )}
          key="credential"
          name="credential"
          rules={{ required: true }}
          defaultValue={
            isDefined(application?.credential)
              ? {
                  label: application.credential.name,
                  value: application.credential.id,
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
        helpValue={`
          The URL or the full name of a ${label.sourceProvider} repository
           (owner/repository) containing the ${label.application} source code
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
                !isDefined(credentialProvider)
                  ? `No options, please select a ${label.sourceProvider}`
                  : undefined
              }
              placeholder={`${
                credentialProvider?.label ?? ''
              } owner/repository or paste a repository URL`}
              inputref={ref}
              options={repositories}
              error={formState.errors?.repository}
              isLoading={
                isDefined(credentialProvider) &&
                isDefined(credential) &&
                credential.value !== 'add-credential' &&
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
        key="name_label"
        value="Name"
        helpValue={`The name of the ${label.application}`}
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="my-awesome-application"
        error={formState.errors?.name}
        inputref={register({ required: true })}
        readOnly={isDefined(application)}
        defaultValue={defaultApplicationName}
      />
    </>
  )
}

export type { RepositoryStepFormData }
export { RepositoryStep }
