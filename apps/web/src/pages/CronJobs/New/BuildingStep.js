import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'
import { useStaticData } from 'app/redux/static-data'

import {
  Input,
  Select,
  Text,
  Label
} from '../../../components/Forms'

const BuildingStep = ({ useFormContext, userOptions }) => {
  const [frequencyOptions, setFrequencyOptions] = useState([])

  const {
    setValue,
    register,
    control,
    errors,
  } = useFormContext()

  const {
    fetchCronJobOptions,
    staticData,
    resetOptions,
  } = useStaticData()

  useEffect(() => {
    if (userOptions && userOptions.length > 0) {
      setValue('run_as_user', userOptions[0])
    }
  }, [userOptions])

  useEffect(() => {
    if (staticData.cronjobs.frequencies) {
      const { cronjobs } = staticData

      const frequencyOptionsData = cronjobs.frequencies
        .map((frequency) => ({
          ...frequency,
          label: frequency.displayable
        }))

      setFrequencyOptions(frequencyOptionsData)
    }
  }, [staticData.cronjobs.frequencies])

  useEffect(() => {
    fetchCronJobOptions()

    return () => resetOptions()
  }, [])

  return (<>
    <Text
      title='Schedule Tasks to automate your routine'
      subTitle='A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed.'
    />

    <Label value='Name' />
    <Input
      type='text'
      key='name'
      name='name'
      placeholder='Ex: cron with env'

      variant='outlined'
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Label value='Command' />
    <Input
      type='text'
      key='command'
      name='command'
      placeholder='Ex: echo devopness rocks!'

      variant='outlined'
      error={errors?.command}
      inputref={register({ required: true })}
    />

    {
      userOptions && (<>
        <Label
          value='Run as'
          help
          helpValue={`
          We recommend running your Cron jobs
          under a system user account that has
          only the required privileges for the task.
          Using root for a Cron job should be very
          rare and avoided whenever possible.
          `}
        />
        <Controller
          as={<Select />}
          key='run_as_user'
          name='run_as_user'
          options={userOptions}
          placeholder='Select a user'

          error={errors?.run_as_user}
          rules={{ required: true }}
          control={control}
        />
      </>)
    }

    {
      frequencyOptions &&
      (<>
        <Label
          value='Frequency'
          help
          helpValue={`
          All daily basis tasks run at 00:00,
          machines configurated by devopness use
          the UTC+00 timezone by default.`}
        />
        <Controller
          as={<Select />}
          key='pattern'
          name='pattern'
          options={frequencyOptions}
          placeholder='Select a frequency'

          error={errors?.pattern}
          rules={{ required: true }}
          control={control}
        />
      </>)
    }
  </>)
}

BuildingStep.propTypes = {
  useFormContext: PropTypes.any,
  userOptions: PropTypes.array,
}

export default BuildingStep
