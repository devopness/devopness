import React, { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import { Input, Label, Text } from 'src/components/Forms'
import Select, { OptionProps } from 'src/components/Forms/Select'
import { useCronJobs } from 'src/redux/cron-jobs'

export interface SelectOption {
  label: string
  value: any
}

interface BuildingStepProps {
  userOptions: SelectOption[]
}

const BuildingStep = (props: BuildingStepProps): JSX.Element => {
  const [frequencyOptions, setFrequencyOptions] = useState<OptionProps[]>([])
  const { openedCronJob } = useCronJobs()
  const { staticData, fetchCronJobOptions, resetOptions } = useStaticData()
  const { setValue, register, formState, control } = useFormContext()

  const handleSetDefaultValues = (cronJob: SdkModels.CronJob) => {
    setValue('name', cronJob.name)
    setValue('command', cronJob.command)
    setValue('run_as_user', {
      label: cronJob.run_as_user,
      value: cronJob.run_as_user,
    })
    setValue('pattern', {
      label: cronJob.pattern_human_readable,
      value: cronJob.pattern,
    })
  }

  const handleSetFrequencyOptions = () => {
    if (staticData.cronjobs.frequencies != null) {
      const { frequencies } = staticData.cronjobs

      let frequencyOptionsData: OptionProps[] = frequencies.map(
        (frequency: SdkModels.StaticCronJobFrequency) => ({
          label: frequency.human_readable,
          value: frequency.value,
        })
      )

      setFrequencyOptions(frequencyOptionsData)
    }
  }

  useEffect(() => {
    if (openedCronJob?.data) {
      handleSetDefaultValues(openedCronJob.data)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedCronJob.data])

  useEffect(() => {
    handleSetFrequencyOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staticData.cronjobs.frequencies])

  useEffect(() => {
    fetchCronJobOptions()
    return () => {
      resetOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Text
        title="Schedule Tasks to automate your routine"
        subTitle="A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed."
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="Ex: cron with env"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label value="Command" />
      <Input
        type="text"
        key="command"
        name="command"
        placeholder="Ex: echo devopness rocks!"
        error={formState.errors?.command}
        inputref={register({ required: true })}
      />

      {props?.userOptions && (
        <>
          <Label
            value="Run as"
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
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={props.userOptions}
                error={formState.errors?.run_as_user}
                {...controllerProps}
              />
            )}
            key="run_as_user"
            name="run_as_user"
            rules={{ required: true }}
            defaultValue={null}
          />
        </>
      )}

      {frequencyOptions && (
        <>
          <Label
            value="Frequency"
            help
            helpValue={`
              All daily basis tasks run at 00:00,
              machines configurated by devopness user
              the UTC+00 timezone by default.
            `}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={frequencyOptions}
                error={formState.errors?.pattern}
                {...controllerProps}
              />
            )}
            key="pattern"
            name="pattern"
            rules={{ required: true }}
            defaultValue={null}
          />
        </>
      )}
    </>
  )
}

export default BuildingStep
