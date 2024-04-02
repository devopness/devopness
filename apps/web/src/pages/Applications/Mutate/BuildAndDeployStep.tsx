import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'

import type { StackStepFormData } from './StackStep'
import { Input, Text, Label } from 'src/components/Forms'
import { Autocomplete } from 'src/components/Forms/Input/Autocomplete'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type BuildAndDeployFormData = {
  build_command?: string
  install_dependencies_command?: string
  entrypoint: string
  listening_address?: string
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
  const isRequiredListeningAddress =
    currentValues.programming_language?.value.requires_daemon || false

  return (
    <>
      <Text
        title="Define build configuration"
        subTitle={`
        Inform how to gather and build the resources into your application to start
        it in the way you want it.
      `}
      />

      <Label
        key="install_dependencies_command_label"
        value="Install dependencies command"
        help
        helpValue={`
        Indicates command that Devopness must execute to install application dependencies.
      `}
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
        help
        helpValue={`
        The command that should be executed once during deployment to build the source code and get the application in a ready state.
      `}
      />
      <ControlledAutocomplete
        key="build_command"
        name="build_command"
        options={buildCommandDefaultOptions}
        error={formState.errors?.build_command}
        defaultValue={application?.build_command ?? undefined}
        placeholder="npm run build"
      />

      <Label
        key="entrypoint_label"
        value="Entrypoint"
        help
        helpValue={`
        Usually, in static applications, an index file is used.
        However, depending on your app's structure, you may use a custom startup command or a custom file.
      `}
      />
      <Input
        type="text"
        key="entrypoint"
        name="entrypoint"
        placeholder="e.g.: index.js or server.js or index.php or my-site.wsgi:application"
        error={formState.errors?.entrypoint}
        inputref={register({ required: true })}
        defaultValue={application?.entrypoint}
      />

      <Label
        key="listening_address_label"
        value={`Private listening address ${
          isRequiredListeningAddress ? '' : '(optional)'
        }`}
        help
        helpValue={`
        Combination of IP address and listen port of your application
        that will be configured in the web server
      `}
      />
      <Input
        type="text"
        key="listening_address"
        name="listening_address"
        placeholder="http://000.000.000.00:8080"
        error={formState.errors?.listening_address}
        inputref={register({ required: isRequiredListeningAddress })}
        defaultValue={application?.listening_address}
      />
    </>
  )
}

export type { BuildAndDeployFormData }
export { BuildAndDeployStep }
