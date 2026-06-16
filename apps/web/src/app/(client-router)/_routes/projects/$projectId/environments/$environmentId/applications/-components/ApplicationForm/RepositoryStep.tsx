import React, { useEffect, useMemo, useState } from 'react'
import { Button, Input } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import NoLinkedCredentialInfoBanner from 'src/components/Credentials/NoLinkedCredentialInfoBanner'
import type { OptionProps } from 'src/components/Forms'
import { Label, Loading, Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useApplication } from 'src/services/hooks/application'
import {
  useCredential,
  useCredentialEnvironmentLink,
} from 'src/services/hooks/credentials'
import { useRepositoriesByCredential } from 'src/services/hooks/repositoriesBySourceProvider'
import { useRepository } from 'src/services/hooks/repository'
import { useStaticCredential } from 'src/services/hooks/static/credentials'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { getOwnerRepoFromUrl } from './getOwnerRepoFromUrl'

type RepositoryStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential_id: NestedValue<
    OptionProps<
      | ReturnType<typeof useCredentialEnvironmentLink>['data'][number]['id']
      | ReturnType<typeof buildAddNewResourceTypeOption>['value']
    >
  >
  repository: NestedValue<OptionProps<string>>
  name: string
}

type RepositoryStepPageProps = {
  application: ReturnType<typeof useApplication>['data']
  projectId: number
  environmentId: number
  organizationSlug?: string
}

function validateRepositoryFormat(field: { label: string }) {
  return (
    field.label.match(/[\w\.]+\/[\w\.]+/) ||
    'repository does not match "owner/repository" format'
  )
}

function RepositoryStep({
  application,
  projectId,
  environmentId,
  organizationSlug,
}: RepositoryStepPageProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const credentialId = int(urlSearchParams.get('credential-id'))
  const [
    isSourceProviderFieldReadOnly,
    setIsSourceProviderFieldReadOnly,
  ] = useState(isDefined(application) || isDefined(credentialId))

  const [
    showSourceProviderEditWarningMessage,
    setShowSourceProviderEditWarningMessage,
  ] = useState(false)

  const formValues = useFormValues<Partial<RepositoryStepFormData>>()

  const defaultApplicationName = isDefined(application)
    ? application.name
    : (formValues.repository?.value.split('/').at(1)?.toLowerCase() ?? '')

  const { data: credential, isLoading: isLoadingCredential } = useCredential(
    credentialId,
    {
      onSuccess: ({ data: credential }) => {
        setValue('credential_provider', {
          label: credential.provider.code_human_readable,
          value: credential.provider.code,
        })
        setValue('credential_id', {
          label: credential.name,
          value: credential.id,
        })
      },
      onError: ({ status }) => {
        if (status === 404) {
          setError('credential_id', {
            message: `${label.credential} not found`,
          })
        }
      },
    }
  )

  const { data: staticCredentials, isLoading: isLoadingUserSourceProviders } =
    useStaticCredential({
      shouldFetch: !isSourceProviderFieldReadOnly,
    })

  const { data: credentials, isValidating: isValidatingCredentials } =
    useCredentialEnvironmentLink({
      environmentId: isDefined(formValues.credential_provider)
        ? environmentId
        : undefined,
      type: 'source_provider',
      provider: formValues.credential_provider?.value,
      options: {
        onError: (error) => {
          setError('credential_provider', {
            message: error.message,
          })
        },
      },
    })

  const {
    formState,
    control,
    register,
    setValue,
    clearErrors,
    trigger,
    watch,
    setError,
  } = useFormContext<RepositoryStepFormData>()

  const credentialProvider = watch('credential_provider')

  const {
    data: currentSourceProviderRepositories,
    isLoading: isLoadingRepositories,
    isValidating,
  } = useRepositoriesByCredential({
    credentialId:
      isDefined(formValues.credential_id) &&
      typeof formValues.credential_id.value === 'number'
        ? formValues.credential_id.value
        : undefined,
    options: {
      onError: (error) => {
        setError('credential_id', {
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
  const applicationProviderOptions = useMemo(
    () =>
      [
        credential ?? application?.credential,
      ]
        .filter(isDefined)
        .map(({ provider }) => ({
          label: provider.code_human_readable,
          value: provider.code,
          icon: provider.code,
        })),
    [
      credential,
      application?.credential,
    ]
  )

  const sourceProviderOptions = useMemo(() => {
    const userSourceProviders = staticCredentials?.supported_providers.filter(
      ({ type }) => type === 'source_provider'
    )
    if (!isDefined(userSourceProviders)) return []

    return userSourceProviders.map(({ code, name }) => ({
      icon: code,
      label: name,
      value: code,
      defaultChecked: isDefined(formValues.credential_provider)
        ? code === formValues.credential_provider.value
        : undefined,
    })) satisfies React.ComponentPropsWithoutRef<typeof RadioInput>['data']
  }, [
    staticCredentials,
    formValues.credential_provider,
  ])

  const credentialOptions = useMemo(() => {
    const formattedCredentials = credentials.map(({ name, id }) => ({
      label: name,
      value: id,
    }))

    const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
      resourceType: 'credential',
      customLabel: `${credentialProvider?.label} credential` || '',
    })

    return [
      ...formattedCredentials,
      ADD_NEW_CREDENTIAL,
    ]
  }, [
    credentials,
    credentialProvider?.label,
  ])

  useRepository({
    shouldFetch:
      !isSourceProviderFieldReadOnly &&
      isDefined(formValues.credential_id) &&
      isDefined(formValues.repository),
    credentialId:
      typeof formValues?.credential_id?.value === 'number'
        ? formValues.credential_id?.value
        : undefined,
    repository: formValues.repository?.value,
    options: {
      onError: () => {
        setError('repository', {
          message: `repository "${formValues.repository?.value}" not found in ${formValues.credential_id?.label}`,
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

  useEffect(() => {
    if (
      isDefined(application) &&
      !isDefined(formValues.credential_provider) &&
      applicationProviderOptions.length === 1
    ) {
      setValue('credential_provider', applicationProviderOptions[0])
    }
  }, [
    application,
    formValues.credential_provider,
    applicationProviderOptions,
    setValue,
  ])

  const { pathname } = useLocation()

  if (formValues.credential_id?.value === 'add-credential') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/credentials/add`}
        search={{
          returnTo: pathname,
          provider: formValues.credential_provider?.value,
        }}
      />
    )
  }

  const isLoading = isLoadingUserSourceProviders || isLoadingCredential
  const shouldShowNoLinkedCredentialBanner =
    isDefined(formValues.credential_provider) &&
    !isValidatingCredentials &&
    credentials.length === 0
  const shouldDisableCredentialSelector =
    isSourceProviderFieldReadOnly ||
    !isDefined(formValues.credential_provider) ||
    shouldShowNoLinkedCredentialBanner

  if (isLoading) {
    return <Loading />
  }

  return (
    <>
      <Text
        title="Connect your code repository"
        subTitle={`
          Select the Git repository where your ${label.application} source code
          is hosted and give your ${label.application} an unique name.
        `}
      />
      <ConditionalComponent condition={showSourceProviderEditWarningMessage}>
        <div
          style={{
            paddingTop: '1rem',
          }}
        >
          <ReviewContentComponent
            icon="cloudWarning"
            iconColor={getColor('amber.500')}
            backgroundColor={getColor('amber.150')}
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
      <div
        style={{
          display: 'flex',
        }}
      >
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

              setValue('credential_id', null)
              clearErrors('credential_id')
              setValue('repository', null)
              clearErrors('repository')

              trigger('credential_provider')
            },
            checked: isSourceProviderFieldReadOnly || undefined,
            disabled: isSourceProviderFieldReadOnly || undefined,
          }}
          style={{
            flex: 1,
          }}
        />
        <ConditionalComponent condition={isDefined(application)}>
          <Button
            type="button"
            style={{
              borderColor: getColor('slate.300'),
              backgroundColor: getColor('gray.200'),
            }}
            buttonType="outlinedAuxiliary"
            onClick={() => {
              setIsSourceProviderFieldReadOnly(false)
              setShowSourceProviderEditWarningMessage(true)
            }}
          >
            {iconLoader('edit', 18, getColor('slate.400'))}
          </Button>
        </ConditionalComponent>
      </div>
      <Label
        key="credential_label"
        value={label.credential}
        helpValue={`The ${label.sourceProvider} account used to fetch repository details`}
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
              UnpackNestedValue<
                RepositoryStepFormData['credential_id']
              >['value']
            >
              inputref={ref}
              options={credentialOptions}
              error={formState.errors?.credential_id}
              readOnly={shouldDisableCredentialSelector}
              isLoading={isLoadingUserSourceProviders}
              isClearable={
                !isSourceProviderFieldReadOnly &&
                isDefined(formValues.credential_provider)
              }
              onChange={async (e) => {
                onChange(e)
                setValue('repository', null)
                clearErrors('repository')
              }}
              {...controllerProps}
            />
          )}
          key="credential_id"
          name="credential_id"
          rules={{
            required: true,
          }}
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
              borderColor: getColor('slate.300'),
              backgroundColor: getColor('gray.200'),
            }}
            buttonType="outlinedAuxiliary"
            onClick={() => {
              setIsSourceProviderFieldReadOnly(false)
              setShowSourceProviderEditWarningMessage(true)
            }}
          >
            {iconLoader('edit', 18, getColor('slate.400'))}
          </Button>
        </ConditionalComponent>
      </div>

      <NoLinkedCredentialInfoBanner
        projectId={projectId}
        environmentId={environmentId}
        organizationSlug={organizationSlug}
        providerCode={formValues.credential_provider?.value}
        providerName={formValues.credential_provider?.label}
        resourceType="application"
        shouldShow={
          !isValidating &&
          !repositories.length &&
          shouldShowNoLinkedCredentialBanner
        }
      />

      <Label
        key="repository_label"
        value="Repository"
        helpValue={`
          The URL or the full name of a ${label.sourceProvider} repository
           (owner/repository) containing the ${label.application} source code
        `}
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
              UnpackNestedValue<RepositoryStepFormData['repository']>['value']
            >
              noOptionsMessage={
                !isDefined(formValues.credential_provider)
                  ? `No options, please select a ${label.sourceProvider}`
                  : undefined
              }
              placeholder={`${
                formValues.credential_provider?.label ?? ''
              } owner/repository or paste a repository URL`}
              inputref={ref}
              options={repositories}
              error={formState.errors?.repository}
              isLoading={
                isDefined(formValues.credential_provider) &&
                isDefined(formValues.credential_id) &&
                formValues.credential_id.value !== 'add-credential' &&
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
              readOnly={isSourceProviderFieldReadOnly && isDefined(application)}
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
              borderColor: getColor('slate.300'),
              backgroundColor: getColor('gray.200'),
            }}
            buttonType="outlinedAuxiliary"
            onClick={() => {
              setIsSourceProviderFieldReadOnly(false)
              setShowSourceProviderEditWarningMessage(true)
            }}
          >
            {iconLoader('edit', 18, getColor('slate.400'))}
          </Button>
        </ConditionalComponent>
      </div>
      <Label
        key="name_label"
        value="Name"
        helpValue={`A name to easily identify your ${label.application}
          Pro tips: in non-production ${label.environments}, it may be helpful to add the ${label.environment} prefix to your ${label.application} name.
          Example: if you have an ${label.application} “app.example.com” in production, you could also have “dev-app.example.com” in Dev ${label.environment} and “staging-app.example.com” in Staging ${label.environment}.
          All ${label.applications} could have their own ${label.virtualHosts} and be accessible via their own subdomains.
          That makes it more productive for you and your team to test the ${label.application} remotely even before deploying to production.`}
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="my-awesome-application"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        readOnly={isDefined(application)}
        defaultValue={defaultApplicationName}
      />
    </>
  )
}

export type { RepositoryStepFormData }
export { RepositoryStep }
