import React, { useEffect } from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'

import type { StackStepFormData } from './StackStep'
import type { OptionProps } from 'src/components/Forms'
import { Input, Text, Label, Select } from 'src/components/Forms'
import { useFormValues } from 'src/hooks/useFormValues'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

type BuildAndDeployFormData = {
  build_command?: NestedValue<OptionProps<string>>
  install_dependencies_command?: NestedValue<OptionProps<string>>
  entrypoint: string
  listening_address?: string
} & Pick<StackStepFormData, 'programming_language'>

interface BuildAndDeployStepProps {
  application: SdkModels.Application | undefined
}

const UNTYPED_IGNORED_COMMAND_LIST = [
  'custom',
  'none',
] as const

const IGNORED_COMMAND_LIST =
  UNTYPED_IGNORED_COMMAND_LIST as unknown as TypeGuardReadonlyArray<
    typeof UNTYPED_IGNORED_COMMAND_LIST
  >

function BuildAndDeployStep({ application }: BuildAndDeployStepProps) {
  const { formState, control, register, setValue } =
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
    staticApplicationsDefaultCommands?.build
      ?.filter((command) => !IGNORED_COMMAND_LIST.includes(command))
      .map((command) => ({
        value: command,
        label: command,
      })) ?? []
  const installDependenciesCommandDefaultOptions =
    staticApplicationsDefaultCommands?.dependencies
      ?.filter((command) => !IGNORED_COMMAND_LIST.includes(command))
      .map((command) => ({
        value: command,
        label: command,
      })) ?? []
  const isRequiredListeningAddress =
    currentValues.programming_language?.value.requires_daemon || false

  useEffect(() => {
    if (!isDefined(application)) return

    if (isDefined(application.entrypoint)) {
      setValue('entrypoint', application.entrypoint)
    }

    if (isDefined(application.listening_address)) {
      setValue('listening_address', application.listening_address)
    }

    if (isDefined(application.build_command)) {
      setValue('build_command', {
        value: application.build_command,
        label: application.build_command,
      })
    }

    if (isDefined(application.install_dependencies_command)) {
      setValue('install_dependencies_command', {
        value: application.install_dependencies_command,
        label: application.install_dependencies_command,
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
            isCreatable
            isClearable
            inputref={ref}
            shouldAutoSelectSingleOption={false}
            placeholder="Select a command from the options or write a custom command"
            noOptionsMessage="Empty command suggestion list, please write a custom command"
            options={installDependenciesCommandDefaultOptions}
            error={formState.errors?.install_dependencies_command}
            {...controllerProps}
          />
        )}
        key="install_dependencies_command"
        name="install_dependencies_command"
        rules={{ required: false }}
        defaultValue={undefined}
      />

      <Label
        key="build_command"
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
            isCreatable
            isClearable
            inputref={ref}
            shouldAutoSelectSingleOption={false}
            placeholder="Select a command from the options or write a custom command"
            noOptionsMessage="Empty command suggestion list, please write a custom command"
            options={buildCommandDefaultOptions}
            error={formState.errors?.build_command}
            {...controllerProps}
          />
        )}
        key="build_command"
        name="build_command"
        rules={{ required: false }}
        defaultValue={undefined}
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
