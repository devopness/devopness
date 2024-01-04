import React, { useEffect } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { StackStepFormData } from './StackStep'
import type { OptionProps } from 'src/components/Forms'
import { Input, Text, Label, Select } from 'src/components/Forms'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type BuildAndDeployFormData = {
  run_type: NestedValue<OptionProps<boolean>>
  entrypoint: string
  listening_address?: string
} & Pick<StackStepFormData, 'programming_language'>

interface BuildAndDeployStepProps {
  application: SdkModels.Application | undefined
}

const RUN_TYPE_OPTIONS: UnpackNestedValue<
  BuildAndDeployFormData['run_type']
>[] = [
  { label: 'Yes', value: true },
  { label: 'No', value: false },
]

function BuildAndDeployStep({ application }: BuildAndDeployStepProps) {
  const { formState, control, register, setValue } =
    useFormContext<BuildAndDeployFormData>()

  const currentValues = useFormValues<BuildAndDeployFormData>()
  const isRequiredListeningAddress =
    currentValues.programming_language?.value.requires_daemon ||
    currentValues.run_type?.value ||
    false

  useEffect(() => {
    if (!isDefined(application)) return

    const { entrypoint, listening_address, requires_daemon } = application

    if (entrypoint) {
      setValue('entrypoint', entrypoint)
    }

    if (listening_address) {
      setValue('listening_address', listening_address)
    }

    const dynamicProccessDaemon = requires_daemon
      ? { label: 'Yes', value: true }
      : { label: 'No', value: false }

    setValue('run_type', dynamicProccessDaemon)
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
        key="run_type_label"
        value="A Process is required to keep this application running?"
        help
        helpValue={`
        If you need your application process always running
        we gonna startup your application with a daemon to ensure
        they still running all the time.
      `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<BuildAndDeployFormData['run_type']>['value']
          >
            inputref={ref}
            options={RUN_TYPE_OPTIONS}
            error={formState.errors?.run_type}
            readOnly={isDefined(application)}
            {...controllerProps}
          />
        )}
        key="run_type"
        name="run_type"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="entrypoint_label"
        value="Entrypoint / Startup command"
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
