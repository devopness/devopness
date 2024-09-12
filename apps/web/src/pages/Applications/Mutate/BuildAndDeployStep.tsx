import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'

import type { StackStepFormData } from './StackStep'
import { Input, Text, Label } from 'src/components/Forms'
import { Autocomplete } from 'src/components/Forms/Input/Autocomplete'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type BuildAndDeployFormData = {
  root_directory?: string
  build_command?: string
  install_dependencies_command?: string
} & Pick<StackStepFormData, 'programming_language'>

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
  ...inputProps
}: ControlledAutocompleteProps) {
  const { control } = useFormContext()

  return (
    <Controller
      render={({ onChange, ...renderProps }) => (
        <Autocomplete
          autocompleteProps={{
            ...renderProps,
            options,
            onInputChange: (_, data) => onChange(data),
            onChange: (_, data) => onChange(data),
          }}
          inputProps={inputProps}
        />
      )}
      onChange={([
        ,
        data,
      ]: any[]) => data}
      defaultValue={inputProps.defaultValue}
      name={inputProps.name}
      control={control}
    />
  )
}

function BuildAndDeployStep({ application }: BuildAndDeployStepProps) {
  const { formState, register } = useFormContext<BuildAndDeployFormData>()

  const currentValues = useFormValues<
    BuildAndDeployFormData & StackStepFormData
  >()
  const { data: staticApplications } = useStaticApplications()
  const staticApplicationsDefaultCommands =
    staticApplications?.language_runtimes
      .find(
        ({ name }) =>
          isDefined(currentValues.programming_language) &&
          name === currentValues.programming_language.value.language
      )
      ?.frameworks.find(
        ({ name }) =>
          isDefined(currentValues.programming_language) &&
          name === currentValues.programming_language.value.framework
      )?.defaults.commands
  const buildCommandDefaultOptions =
    staticApplicationsDefaultCommands?.build ?? []
  const installDependenciesCommandDefaultOptions =
    staticApplicationsDefaultCommands?.dependencies ?? []

  return (
    <>
      <Text
        title="Define build configuration"
        subTitle={`
          Provide the necessary directory path and commands to gather
          and build resources into your application according to your
          preferences.
        `}
      />

      <Label
        key="root_directory_label"
        value="Root directory"
        isOptional
        helpValue={`
          The directory where your application's
          source code is located.
        `}
      />
      <Input
        type="text"
        key="root_directory"
        name="root_directory"
        placeholder="/src"
        error={formState.errors?.root_directory}
        defaultValue={application?.root_directory ?? undefined}
        inputref={register({ required: false })}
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
        options={installDependenciesCommandDefaultOptions}
        error={formState.errors?.install_dependencies_command}
        defaultValue={application?.install_dependencies_command ?? undefined}
        placeholder="npm install"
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
        options={buildCommandDefaultOptions}
        error={formState.errors?.build_command}
        defaultValue={application?.build_command ?? undefined}
        placeholder="npm run build"
      />
    </>
  )
}

export type { BuildAndDeployFormData }
export { BuildAndDeployStep }
