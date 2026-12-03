import React, { useEffect, useMemo, useState } from 'react'
import {
  Button,
  Input,
  Label,
  RadioSelectCards,
  FormText,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form-v7'
import { FormLoading, Review } from '@devopness/ui-react'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import type { useApplication } from 'src/services/hooks/application'
import { useCredential } from 'src/services/hooks/credentials'
import { useRepositoriesByCredential } from 'src/services/hooks/repositoriesBySourceProvider'
import { useRepository } from 'src/services/hooks/repository'
import { useStaticCredential } from 'src/services/hooks/static/credentials'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { getOwnerRepoFromUrl } from './getOwnerRepoFromUrl'
import { SourceCredentialSelect } from './SourceCredentialSelect'

type RepositoryStepFormData = {
  credential_provider: OptionProps<string> | null
  credential_id: OptionProps<number | 'add-credential'> | null
  repository: OptionProps<string> | null
  name: string
}

type RepositoryStepPageProps = {
  application: ReturnType<typeof useApplication>['data']
  projectId: number
  environmentId: number
  organizationSlug?: string
}

function validateRepositoryFormat(
  field: OptionProps<string> | null | undefined
) {
  if (!isDefined(field)) return true

  return (
    Boolean(field.label.match(/[\w.]+\/[\w.]+/)) ||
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
  const [isSourceProviderFieldReadOnly, setIsSourceProviderFieldReadOnly] =
    useState(isDefined(application) || isDefined(credentialId))

  const [
    showSourceProviderEditWarningMessage,
    setShowSourceProviderEditWarningMessage,
  ] = useState(false)

  const formValues = useFormValuesV7<Partial<RepositoryStepFormData>>()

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

  const {
    formState,
    control,
    register,
    setValue,
    clearErrors,
    trigger,
    setError,
  } = useFormContext<RepositoryStepFormData>()

  useEffect(() => {
    if (isDefined(application) || !isDefined(formValues.repository)) return

    setValue('name', defaultApplicationName, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }, [application, defaultApplicationName, formValues.repository, setValue])

  const {
    data: currentSourceProviderRepositories,
    isLoading: isLoadingRepositories,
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
    [currentSourceProviderRepositories]
  )
  const applicationProviderOptions = useMemo(
    () =>
      [credential ?? application?.credential]
        .filter(isDefined)
        .map(({ provider }) => ({
          label: provider.code_human_readable,
          value: provider.code,
          icon: provider.code,
          checked: true,
        })),
    [credential, application?.credential]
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
    })) satisfies React.ComponentPropsWithoutRef<
      typeof RadioSelectCards
    >['data']
  }, [staticCredentials, formValues.credential_provider])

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
  }, [register])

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
  if (isLoading) {
    return <FormLoading />
  }

  return (
    <>
      <FormText
        title="Connect your code repository"
        subTitle={`
          Select the Git repository where your source code is hosted and give
          your ${label.application} a unique name.
        `}
        showLine={false}
      />
      <ConditionalComponent condition={showSourceProviderEditWarningMessage}>
        <div
          style={{
            paddingTop: '1rem',
          }}
        >
          <Review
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
      <div
        style={{
          display: 'flex',
        }}
      >
        <RadioSelectCards
          groups={[
            {
              label: label.sourceProvider,
              data: isSourceProviderFieldReadOnly
                ? applicationProviderOptions
                : sourceProviderOptions,
            },
          ]}
          name="credential_provider"
          density="compact"
          showSelectionIndicator={false}
          error={formState.errors?.credential_provider}
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            flex: 1,
          }}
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
            disabled: isSourceProviderFieldReadOnly || undefined,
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
      <SourceCredentialSelect
        environmentId={environmentId}
        projectId={projectId}
        organizationSlug={organizationSlug}
        providerCode={formValues.credential_provider?.value}
        providerName={formValues.credential_provider?.label}
        labelValue={label.credential}
        helpValue={`The ${label.sourceProvider} account used to fetch repository details`}
        isReadOnly={isSourceProviderFieldReadOnly}
        defaultValue={
          isDefined(application?.credential)
            ? {
                label: application.credential.name,
                value: application.credential.id,
              }
            : null
        }
        showEditButton={isDefined(application)}
        onEdit={
          isDefined(application)
            ? () => {
                setIsSourceProviderFieldReadOnly(false)
                setShowSourceProviderEditWarningMessage(true)
              }
            : undefined
        }
        onChange={() => {
          setValue('repository', null)
          clearErrors('repository')
        }}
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
          render={({
            field: { name, onBlur, onChange, value },
            fieldState,
          }) => (
            <Select<NonNullable<RepositoryStepFormData['repository']>['value']>
              noOptionsMessage={
                !isDefined(formValues.credential_provider)
                  ? `No options, please select a ${label.sourceProvider}`
                  : undefined
              }
              placeholder={`${
                formValues.credential_provider?.label ?? ''
              } owner/repository or paste a repository URL`}
              options={repositories}
              error={fieldState.error ?? formState.errors?.repository}
              name={name}
              onBlur={onBlur}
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
                clearErrors('name')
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
              value={value}
              isReadOnly={
                isSourceProviderFieldReadOnly && isDefined(application)
              }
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
        placeholder="my-awesome-application"
        error={formState.errors?.name}
        {...register('name', {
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
