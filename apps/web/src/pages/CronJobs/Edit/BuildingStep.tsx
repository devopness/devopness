import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller } from 'react-hook-form'

import { useCronJobs } from '../../../app/redux/cron-jobs'
import { useStaticData } from '../../../app/redux/static-data'
import { Text, Label, Input, Select } from '../../../components/Forms'

export interface SelectOption {
  label: string;
  value: any;
}

interface BuildingStepProps {
  useFormContext: any;
  userOptions: SelectOption[];
}

interface CronJobFrequency extends SdkModels.CronJobFrequency {
  label?: SdkModels.CronJobPattern;
}

const BuildingStep = (props: BuildingStepProps): JSX.Element => {
  const [frequencyOptions, setFrequencyOptions] = useState<CronJobFrequency[]>([])
  const { openedCronJob } = useCronJobs()
  const { staticData, fetchCronJobOptions, resetOptions } = useStaticData()
  const { setValue, register, errors, control } = props.useFormContext()

  const handleSetDefaultValues = (cronJob: SdkModels.CronJob) => {
    setValue('name', cronJob.name)
    setValue('command', cronJob.command)
    setValue('run_as_user', {
      label: cronJob.run_as_user,
      value: cronJob.run_as_user
    })
    setValue('pattern', {
      label: cronJob.pattern_human_readable,
      value: cronJob.pattern
    })
  }

  const handleSetFrequencyOptions = () => {
    if (staticData.cronjobs.frequencies != null) {
      const { frequencies } = staticData.cronjobs

      let frequencyOptionsData: CronJobFrequency[] = frequencies
        .map((frequency: SdkModels.CronJobFrequency) => ({
          label: frequency.human_readable,
          ...frequency
        }))

      setFrequencyOptions(frequencyOptionsData)
    }
  }

  useEffect(() => {
    if (openedCronJob?.data) {
      handleSetDefaultValues(openedCronJob.data)
    }
  }, [openedCronJob.data])

  useEffect(() => {
    handleSetFrequencyOptions()
  }, [staticData.cronjobs.frequencies])

  useEffect(() => {
    fetchCronJobOptions()
    return () => { resetOptions() }
  }, [])

  return (
    <>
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
        error={errors?.name}
        inputref={register({ required: true })}
      />

      <Label value='Command' />
      <Input
        type='text'
        key='command'
        name='command'
        placeholder='Ex: echo devopness rocks!'
        error={errors?.command}
        inputref={register({ required: true })}
      />

      {props?.userOptions &&
        (
          <>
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
              options={props.userOptions}
              defaultValue={null}
              placeholder='Select a user'
              error={errors?.run_as_user}
              rules={{ required: true }}
              control={control}
            />
          </>
        )
      }

      {frequencyOptions &&
        (
          <>
            <Label
              value='Frequency'
              help
              helpValue={`
              All daily basis tasks run at 00:00,
              machines configurated by devopness use
              the UTC+00 timezone by default.
            `}
            />
            <Controller
              as={<Select />}
              key='pattern'
              name='pattern'
              options={frequencyOptions}
              defaultValue={null}
              placeholder='Select a frequency'
              error={errors?.pattern}
              rules={{ required: true }}
              control={control}
            />
          </>
        )
      }
    </>
  )
}

export default BuildingStep
