import React, { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'
import { useStaticApplications } from '@hooks/static'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { Label, Text } from 'src/components/Forms'
import { Autocomplete } from 'src/components/Forms/Input/Autocomplete'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import type { OptionProps } from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

import type { StackStepFormData } from './StackStep'

type BuildAndDeployFormData = {
  build_command?: string
  framework: NestedValue<OptionProps<string>>
  install_dependencies_command?: string
  root_directory?: string
}

interface BuildAndDeployStepProps {
  application: SdkModels.Application | undefined
}

type ControlledAutocompleteProps = Omit<
  React.ComponentPropsWithoutRef<typeof Input>,
  'type'
> &
  Required<Pick<React.ComponentPropsWithoutRef<typeof Input>, 'name'>> & {
    options?: string[]
  }

function ControlledAutocomplete({
  options = [],
  defaultValue,
  ...inputProps
}: ControlledAutocompleteProps) {
  const { control } = useFormContext()

  return (
    <Controller
      render={({ onChange, value, ...renderProps }) => (
        <Autocomplete
          autocompleteProps={{
            ...renderProps,
            value: value ?? '',
            options,
            onChange: (_, data) => onChange(data),
            onInputChange: (_, data) => onChange(data),
          }}
          inputProps={{
            ...inputProps,
            value: value ?? '',
          }}
        />
      )}
      defaultValue={defaultValue ?? ''}
      name={inputProps.name}
      control={control}
    />
  )
}

function BuildAndDeployStep({ application }: BuildAndDeployStepProps) {
  const { clearErrors, control, formState, register, setValue } =
    useFormContext<
      BuildAndDeployFormData & Pick<StackStepFormData, 'programming_language'>
    >()

  const currentValues = useFormValues<
    BuildAndDeployFormData & StackStepFormData
  >()
  const { data: staticApplications } = useStaticApplications()
  const frameworkDefaults = useMemo(
    () =>
      staticApplications?.language_runtimes
        .find(
          ({ name }) =>
            isDefined(currentValues.programming_language) &&
            name === currentValues.programming_language.value.name
        )
        ?.frameworks.find(
          ({ name }) =>
            isDefined(currentValues.framework) &&
            name === currentValues.framework.value
        )?.defaults,
    [
      currentValues.framework,
      currentValues.programming_language,
      staticApplications,
    ]
  )

  const frameworksOptions = useMemo(() => {
    if (
      !currentValues.programming_language?.value ||
      !staticApplications?.language_runtimes
    ) {
      return []
    }

    const selectedLanguage = staticApplications.language_runtimes.find(
      (languageRuntime) =>
        languageRuntime.name === currentValues.programming_language?.value.name
    )

    if (!selectedLanguage) {
      return []
    }

    return [
      {
        label: `${selectedLanguage.name_human_readable} (No Framework)`,
        value: 'none',
        icon: selectedLanguage.name,
      },
      ...selectedLanguage.frameworks
        .filter((framework) => framework.name !== 'none')
        .map((framework) => ({
          label: framework.name_human_readable,
          value: framework.name,
          icon: `${selectedLanguage.name}-${framework.name}`,
        })),
    ]
  }, [
    currentValues.programming_language,
    staticApplications,
  ])

  const applicationFrameworkOption = useMemo(() => {
    if (!isDefined(application)) return undefined

    return frameworksOptions.filter(
      (framework) => framework.value === application.framework
    )
  }, [
    application,
    frameworksOptions,
  ])

  useEffect(() => {
    // Pre-select the framework when only one option is available
    if (!isDefined(currentValues.framework) && frameworksOptions.length === 1) {
      setValue('framework', frameworksOptions[0], { shouldValidate: true })
    }

    // Auto select the application framework option if it exists
    if (
      isDefined(applicationFrameworkOption) &&
      currentValues.framework?.value !== applicationFrameworkOption.at(0)?.value
    ) {
      setValue('framework', applicationFrameworkOption[0])
    }

    // Auto set the framework default values for the root directory and commands
    if (
      currentValues.root_directory?.length === 0 &&
      isDefined(frameworkDefaults?.root_directory)
    ) {
      setValue('root_directory', frameworkDefaults.root_directory)
    }

    if (
      currentValues.build_command?.length === 0 &&
      isDefined(frameworkDefaults?.commands?.build?.at(0))
    ) {
      setValue('build_command', frameworkDefaults.commands.build.at(0))
    }

    if (
      currentValues.install_dependencies_command?.length === 0 &&
      isDefined(frameworkDefaults?.commands?.dependencies?.at(0))
    ) {
      setValue(
        'install_dependencies_command',
        frameworkDefaults.commands.dependencies.at(0)
      )
    }

    return () => {}
  }, [
    currentValues.framework,
    currentValues.root_directory,
    currentValues.build_command,
    currentValues.install_dependencies_command,
    frameworksOptions,
    applicationFrameworkOption,
    frameworkDefaults,
    setValue,
  ])

  return (
    <>
      <Text
        title="Define build configuration"
        subTitle={`
          Choose a framework and set the directory and commands used to build your ${label.application}.
        `}
      />

      <Label
        key="framework_label"
        value="Framework"
        helpValue={`
          Select the framework used in your ${label.application} source code.
          The framework determines the build and deploy settings, such as the
          commands used to install dependencies, environment variables and
          configuration files created automatically by Devopness.
        `}
      />
      <Controller
        control={control}
        render={({ onChange, value }) => (
          <RadioInput
            data={(applicationFrameworkOption ?? frameworksOptions).map(
              (framework) => ({
                ...framework,
                checked: value?.value === framework.value,
                defaultChecked:
                  (isDefined(application) &&
                    application.framework === framework.value) ||
                  currentValues.framework?.value === framework.value,
              })
            )}
            name="framework"
            error={formState.errors?.framework}
            inputProps={{
              onChange: ({ target }) => {
                const selectedFramework = (
                  applicationFrameworkOption ?? frameworksOptions
                ).find((framework) => framework.value === target.value)

                if (!selectedFramework) return

                setValue('framework', selectedFramework, {
                  shouldValidate: true,
                })
                clearErrors('framework')

                setValue('root_directory', '')
                clearErrors('root_directory')

                setValue('install_dependencies_command', '')
                clearErrors('install_dependencies_command')

                setValue('build_command', '')
                clearErrors('build_command')

                onChange(selectedFramework)
              },
              disabled: isDefined(application),
            }}
          />
        )}
        key="framework"
        name="framework"
        defaultValue={null}
        rules={{
          required: 'Please select a framework',
        }}
      />

      <Label
        key="root_directory_label"
        value="Root directory"
        isOptional
        helpValue={`
          The working directory within your ${label.application}'s repository from which
          pipeline build and deploy commands will be executed. It's usually the
          repository's root (/) or a directory where the package manager files
          are located.
        `}
      />
      <Input
        type="text"
        key="root_directory"
        name="root_directory"
        error={formState.errors?.root_directory}
        defaultValue={application?.root_directory}
        ref={register({
          required: false,
        })}
        style={{ height: '30px' }}
      />

      <Label
        key="install_dependencies_command_label"
        value="Install dependencies command"
        helpValue={`
          The command that should be executed once during
          deployment to install the dependencies required
          to build and run your ${label.application}.
        `}
        isOptional
      />
      <ControlledAutocomplete
        key="install_dependencies_command"
        name="install_dependencies_command"
        options={frameworkDefaults?.commands?.dependencies ?? []}
        error={formState.errors?.install_dependencies_command}
        defaultValue={application?.install_dependencies_command ?? undefined}
      />

      <Label
        key="build_command_label"
        value="Build command"
        helpValue={`
          The command that should be executed once during
          deployment to build the source code and get the
          ${label.application} in a ready state.
        `}
        isOptional
      />
      <ControlledAutocomplete
        key="build_command"
        name="build_command"
        options={frameworkDefaults?.commands?.build ?? []}
        error={formState.errors?.build_command}
        defaultValue={application?.build_command ?? undefined}
      />
    </>
  )
}

export { BuildAndDeployStep }
export type { BuildAndDeployFormData }
