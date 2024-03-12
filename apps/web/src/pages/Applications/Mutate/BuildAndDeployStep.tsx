import React, { useEffect } from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'

import type { StackStepFormData } from './StackStep'
import type { OptionProps } from 'src/components/Forms'
import { Input, Text, Label, Select } from 'src/components/Forms'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type BuildAndDeployFormData = {
  build_command?: NestedValue<OptionProps<string>>
  build_command_custom?: string
  install_dependencies_command?: NestedValue<OptionProps<string>>
  install_dependencies_command_custom?: string
  entrypoint: string
  listening_address?: string
} & Pick<StackStepFormData, 'programming_language'>

interface BuildAndDeployStepProps {
  application: SdkModels.Application | undefined
}

function BuildAndDeployStep({ application }: BuildAndDeployStepProps) {
  const { formState, control, register, setValue, watch } =
    useFormContext<BuildAndDeployFormData>()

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
    staticApplicationsDefaultCommands?.build?.map((command) => ({
      value: command === 'none' ? '' : command,
      label: command,
    })) ?? []
  const installDependenciesCommandDefaultOptions =
    staticApplicationsDefaultCommands?.dependencies?.map((command) => ({
      value: command === 'none' ? '' : command,
      label: command,
    })) ?? []
  const isRequiredListeningAddress =
    currentValues.programming_language?.value.requires_daemon || false
  const showInstallDependenciesCommandCustomField =
    currentValues.install_dependencies_command?.value === 'custom'
  const showRequiredBuildCommandCustomField =
    currentValues.build_command?.value === 'custom'

  useEffect(() => {
    if (!isDefined(application)) return

    if (isDefined(application.entrypoint)) {
      setValue('entrypoint', application.entrypoint)
    }

    if (isDefined(application.listening_address)) {
      setValue('listening_address', application.listening_address)
    }

    const isStaticInstallDependenciesCommand =
      staticApplicationsDefaultCommands?.dependencies?.some(
        (command) => application.install_dependencies_command === command
      )
    if (
      !isDefined(application.install_dependencies_command) ||
      application.install_dependencies_command.length === 0
    ) {
      setValue('install_dependencies_command', {
        value: undefined,
        label: 'none',
      })
    } else if (isStaticInstallDependenciesCommand) {
      setValue('install_dependencies_command', {
        value: application.install_dependencies_command,
        label: application.install_dependencies_command,
      })
    } else {
      setValue(
        'install_dependencies_command_custom',
        application.install_dependencies_command ?? ''
      )
      setValue('install_dependencies_command', {
        value: 'custom',
        label: 'custom',
      })
    }

    const isStaticBuildCommand = staticApplicationsDefaultCommands?.build?.some(
      (command) => application.build_command === command
    )
    if (
      !isDefined(application.build_command) ||
      application.build_command.length === 0
    ) {
      setValue('build_command', {
        value: undefined,
        label: 'none',
      })
    } else if (isStaticBuildCommand) {
      setValue('build_command', {
        value: application.build_command,
        label: application.build_command,
      })
    } else {
      setValue(
        'build_command_custom',
        application.build_command
      )
      setValue('build_command', {
        value: 'custom',
        label: 'custom',
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    application,
  ])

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
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={installDependenciesCommandDefaultOptions}
            error={formState.errors?.install_dependencies_command}
            {...controllerProps}
          />
        )}
        key="install_dependencies_command"
        name="install_dependencies_command"
        rules={{ required: true }}
        defaultValue={undefined}
      />
      {showInstallDependenciesCommandCustomField && (
        <>
          <Label
            key="install_dependencies_command_custom_label"
            value="Install dependencies command custom"
          />
          <Input
            type="text"
            key="install_dependencies_command_custom"
            name="install_dependencies_command_custom"
            error={formState.errors?.install_dependencies_command_custom}
            inputref={register({
              required: showInstallDependenciesCommandCustomField,
            })}
            defaultValue={watch('install_dependencies_command_custom', application?.install_dependencies_command)}
          />
        </>
      )}

      <Label
        key="build_command_label"
        value="Build command"
        help
        helpValue={`
        The command that should be executed once during deployment to build the source code and get the application in a ready state.
      `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={buildCommandDefaultOptions}
            error={formState.errors?.build_command}
            {...controllerProps}
          />
        )}
        key="build_command"
        name="build_command"
        rules={{ required: true }}
        defaultValue={undefined}
      />
      {showRequiredBuildCommandCustomField && (
        <>
          <Label
            key="build_command_custom_label"
            value="Build command custom"
          />
          <Input
            type="text"
            key="build_command_custom"
            name="build_command_custom"
            error={formState.errors?.build_command_custom}
            inputref={register({
              required: showRequiredBuildCommandCustomField,
            })}
            defaultValue={watch('build_command_custom', application?.build_command)}
          />
        </>
      )}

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
      />
    </>
  )
}

export type { BuildAndDeployFormData }
export { BuildAndDeployStep }
