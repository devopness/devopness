import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { useApplications } from 'src/app/redux/applications'

import { Input, Text, Label, Select } from 'src/components/Forms'

const BuildAndDeployStep = () => {
  const [
    isRequiredListeningAddress,
    setIsRequiredListeningAddress,
  ] = useState<boolean>(false)

  const { openedApplication } = useApplications()

  const { formState, control, register, watch, setValue } = useFormContext()

  const watchFieldsStackForm = watch(['programming_language'])
  const watchFieldsBuildForm = watch(['run_type'])

  const handleFillingInData = (application: SdkModels.Application) => {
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
  }

  useEffect(() => {
    if (watchFieldsStackForm?.programming_language) {
      const programmingLanguage = watchFieldsStackForm?.programming_language
      setIsRequiredListeningAddress(programmingLanguage.value.requires_daemon)
    }
  }, [watchFieldsStackForm])

  useEffect(() => {
    if (watchFieldsBuildForm?.run_type) {
      const runType = watchFieldsBuildForm.run_type
      setIsRequiredListeningAddress(runType.value)
    }
  }, [watchFieldsBuildForm])

  useEffect(() => {
    if (openedApplication.data) {
      handleFillingInData(openedApplication.data)
    }
  }, [openedApplication.data])

  return (
    <>
      <Text
        title="Assemble and Kick-off settings"
        subTitle={`
        Inform how to gather and build the resources into your application to start
        it in the way you want it.
      `}
      />

      <Label
        key="build_command_label"
        value="Build command"
        help
        helpValue={`
        If you have dependencies, maybe from specific versions,
        related to packages in your app the build command are critical
        to the success of your deploy. If existis, it's usually documented on package.json
      `}
      />
      <Input
        type="text"
        key="build_command"
        name="build_command"
        defaultValue="Edit the build command in your Application pipeline"
        error={formState.errors?.build_command}
        publicStyle={{ fontStyleValue: 'italic' }}
        readOnly
        inputref={register()}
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
          <Select
            inputref={ref}
            options={[]}
            error={formState.errors?.run_type}
            readOnly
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
        Usually in static applications a index file but depending on how
        you've structured your app you may use a custom startup command or custom file.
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

export default BuildAndDeployStep
