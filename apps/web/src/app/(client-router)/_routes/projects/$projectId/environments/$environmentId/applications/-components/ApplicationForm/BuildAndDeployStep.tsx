import React, { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Input, FormText as Text } from '@devopness/ui-react'
import { useStaticApplications } from '@hooks/static'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import { Autocomplete } from 'src/components/Forms/Input/Autocomplete'
import Select from 'src/components/Forms/Select'
import type { OptionProps } from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

import { parseStackSelectionValue } from './stackSelection'
import type { StackStepFormData } from './StackStep'

type BuildAndDeployFormData = {
  engine_version: NestedValue<OptionProps<string>>
  build_command?: string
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
  const { formState, control, register, setValue } =
    useFormContext<BuildAndDeployFormData>()

  const currentValues = useFormValues<
    BuildAndDeployFormData & Pick<StackStepFormData, 'stack_selection'>
  >()
  const { data: staticApplications } = useStaticApplications()
  const parsedStackSelection = useMemo(
    () => parseStackSelectionValue(currentValues.stack_selection),
    [currentValues.stack_selection]
  )
  const selectedLanguage = useMemo(() => {
    if (
      !isDefined(parsedStackSelection?.programmingLanguage) ||
      !staticApplications
    ) {
      return undefined
    }

    return staticApplications.language_runtimes.find(
      ({ name }) => name === parsedStackSelection.programmingLanguage
    )
  }, [parsedStackSelection, staticApplications])
  const engineVersionOptions = useMemo(() => {
    if (
      !isDefined(parsedStackSelection?.programmingLanguage) ||
      !staticApplications
    ) {
      return []
    }

    const selectedLanguage = staticApplications.language_runtimes.find(
      (lang) => lang.name === parsedStackSelection.programmingLanguage
    )

    if (!selectedLanguage?.engine_versions) {
      return []
    }

    return selectedLanguage.engine_versions
      .filter((version): version is { version: string } => !!version.version)
      .map(
        ({ version }) =>
          ({
            label: version,
            value: version,
          }) satisfies OptionProps<string>
      )
  }, [parsedStackSelection, currentValues.stack_selection, staticApplications])

  const frameworkDefaults = useMemo(() => {
    if (!selectedLanguage) return undefined

    return selectedLanguage.frameworks.find(
      ({ name }) =>
        isDefined(parsedStackSelection?.framework) &&
        name === parsedStackSelection.framework
    )?.defaults
  }, [selectedLanguage, parsedStackSelection, staticApplications])

  useEffect(() => {
    if (
      !isDefined(currentValues.engine_version) &&
      engineVersionOptions.length > 0
    ) {
      setValue('engine_version', engineVersionOptions.at(0))
    }

    return () => {}
  }, [currentValues.engine_version, engineVersionOptions, setValue])

  useEffect(() => {
    // Auto set the framework default values for the root directory and commands
    if (
      (!isDefined(currentValues.root_directory) ||
        currentValues.root_directory.length === 0) &&
      isDefined(frameworkDefaults?.root_directory)
    ) {
      setValue('root_directory', frameworkDefaults.root_directory)
    }

    if (
      (!isDefined(currentValues.build_command) ||
        currentValues.build_command.length === 0) &&
      isDefined(frameworkDefaults?.commands?.build?.at(0))
    ) {
      setValue('build_command', frameworkDefaults.commands.build.at(0))
    }

    if (
      (!isDefined(currentValues.install_dependencies_command) ||
        currentValues.install_dependencies_command.length === 0) &&
      isDefined(frameworkDefaults?.commands?.dependencies?.at(0))
    ) {
      setValue(
        'install_dependencies_command',
        frameworkDefaults.commands.dependencies.at(0)
      )
    }

    return () => {}
  }, [
    currentValues.root_directory,
    currentValues.build_command,
    currentValues.install_dependencies_command,
    frameworkDefaults,
    setValue,
  ])

  return (
    <>
      <Text
        title="Define build configuration"
        subTitle={`
          Select the programming language version, then set the directory and
          commands used to build your ${label.application}.
        `}
      />
      <Label
        key="engine_version_label"
        value={
          selectedLanguage?.name_human_readable
            ? `${selectedLanguage.name_human_readable} version`
            : 'Engine version'
        }
        helpValue={`
          The engine version refers to the specific version of the selected
          tech stack (e.g., runtime or language version) that will be used to
          build and run your ${label.application}. Make sure to choose the
          version that matches your Application's requirements.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={engineVersionOptions}
            error={formState.errors?.engine_version}
            isDisabled={!selectedLanguage}
            {...controllerProps}
          />
        )}
        key="engine_version"
        name="engine_version"
        rules={{
          required: true,
        }}
        defaultValue={engineVersionOptions.at(0) ?? null}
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
