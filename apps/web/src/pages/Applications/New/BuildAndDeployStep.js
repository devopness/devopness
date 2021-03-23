import React, { useState, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'

import {
  Input,
  Text,
  Label,
  Select,
} from 'src/components/Forms'

const BuildAndDeployStep = ({ headerTitle, headerSubTitle }) => {
  const [hasListeningAddress, setHasListeningAddress] = useState(false)
  const [isRequiredListeningAddress, setIsRequiredListeningAddress] = useState(
    false,
  )

  const {
    formState,
    control,
    register,
    watch,
  } = useFormContext()

  const watchFieldsRepositoryForm = watch(['application_type'])
  const watchFieldsStackForm = watch(['programming_language'])
  const watchFieldsBuildForm = watch(['run_type'])

  useEffect(() => {
    const { application_type } = watchFieldsRepositoryForm
    if (application_type) {
      setHasListeningAddress(application_type.value === 'web')
    }
  }, [watchFieldsRepositoryForm])

  useEffect(() => {
    const { programming_language } = watchFieldsStackForm

    if (programming_language) {
      const isRequiredDaemon = programming_language.value.requires_daemon
      setIsRequiredListeningAddress(isRequiredDaemon)
    }
  }, [watchFieldsStackForm])

  useEffect(() => {
    const { run_type } = watchFieldsBuildForm

    if (run_type) {
      setIsRequiredListeningAddress(run_type.value)
    }
  }, [watchFieldsBuildForm])

  return (<>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
    />

    <Label
      key='build_command_label'
      value='Build command (Optional)'
      help
      helpValue={`
        If you have dependencies, maybe from specific versions,
        related to packages in your app the build command are critical
        to the success of your deploy. If existis, it's usually documented on package.json
      `}
    />
    <Input
      type='text'
      key='build_command'
      name='build_command'
      placeholder='npm run build'
      variant='outlined'
      error={formState.errors?.build_command}
      inputref={register}
    />

    <Label
      key='run_type_label'
      value='A Process is required to keep this application running?'
      help
      helpValue={`
        If you need your application process always running
        we gonna startup your application with a daemon to ensure
        they still running all the time.
      `}
    />
    <Controller
      control={control}
      render={(controllerProps) => (<Select
        inputref={controllerProps.ref}
        options={[
          { label: 'Yes', value: true },
          { label: 'No', value: false }
        ]}
        error={formState.errors?.run_type}
        {...controllerProps}
      />)}
      key='run_type'
      name='run_type'
      defaultValue={null}
      rules={{ required: true }}
    />

    <Label
      key='entrypoint_label'
      value='Entrypoint / Startup command'
      help
      helpValue={`
        Usually in static applications a index file but depending on how
        you've structured your app you may use a custom startup command or custom file.
      `}
    />
    <Input
      type='text'
      key='entrypoint'
      name='entrypoint'
      placeholder='e.g.: index.js or server.js or index.php or my-site.wsgi:application'
      variant='outlined'
      error={formState.errors?.entrypoint}
      inputref={register({ required: true })}
    />

    {
      hasListeningAddress &&
      <>
        <Label
          key='listening_address_label'
          value={`Private listening address ${isRequiredListeningAddress ? '' : '(optional)'}`}
          help
          helpValue={`
            Combination of IP address and listen port of your application
            that will be configured in the web server
          `}
        />
        {
          isRequiredListeningAddress
            ? (
              <Input
                type='text'
                key='listening_address'
                name='listening_address'
                placeholder='http://000.000.000.00:8080'
                variant='outlined'
                error={formState.errors?.listening_address}
                inputref={register({ required: true })}
              />
            )
            : (
              <Input
                type='text'
                key='listening_address'
                name='listening_address'
                placeholder='http://000.000.000.00:8080'
                variant='outlined'
                error={formState.errors?.listening_address}
                inputref={register}
              />
            )
        }
      </>
    }
  </>)
}

BuildAndDeployStep.propTypes = {
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default BuildAndDeployStep
