import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import {
  Input,
  Text,
  Label,
  Select,
} from '../../../components/Forms'

const BuildAndDeployStep = ({ useFormContext, headerTitle, headerSubTitle }) => {
  const [hasListeningAddress, setHasListeningAddress] = useState(false)
  const [isRequiredListeningAddress, setIsRequiredListeningAddress] = useState(false)

  const {
    register,
    errors,
    control,
    watch,
  } = useFormContext()

  const watchApplicationTypeAndRunType = watch(['application_type', 'run_type'])

  useEffect(() => {
    const { application_type, run_type } = watchApplicationTypeAndRunType

    if (application_type && run_type) {
      setHasListeningAddress(application_type.value === 'web')
      setIsRequiredListeningAddress(run_type.value === 'always_running')
    }
  }, [watchApplicationTypeAndRunType])

  return (<>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
    />

    <Label
      key='run_type_label'
      value='Run type'
      help
      helpValue={`
        If you need your application process always running
        we gonna startup your application with a daemon to ensure
        they still running all the time.
      `}
    />
    <Controller
      as={<Select />}
      key='run_type'
      name='run_type'
      options={[
        { label: 'Always running', value: 'always_running' },
        { label: 'On demand', value: 'on_demand' }
      ]}
      error={errors?.run_type}
      rules={{ required: true }}
      control={control}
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
      error={errors?.build_command}
      inputref={register({ required: false })}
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
      error={errors?.entrypoint}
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
        <Input
          type='text'
          key='listening_address'
          name='listening_address'
          placeholder='http://000.000.000.00:8080'
          variant='outlined'
          error={errors?.listening_address}
          inputref={register({ required: isRequiredListeningAddress })}
        />
      </>
    }

  </>)
}

BuildAndDeployStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default BuildAndDeployStep
