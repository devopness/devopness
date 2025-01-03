import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Input, Text, Label } from 'src/components/Forms'
import { Alert } from '@devopness/ui-react'
import Select from 'src/components/Forms/Select'
import { useStaticCronJobs } from 'src/services/hooks/static/cronJobs'
import { textDefinitions } from 'src/utils/text-definitions'

interface SelectOption {
  label: string
  value: any
}

interface BuildingStepProps {
  userOptions: SelectOption[]
  setLoadPageError: (value: string | undefined) => void
  loadPageError: string | undefined
  isEditing: boolean
}

function BuildingStep({
  userOptions,
  loadPageError,
  isEditing,
}: BuildingStepProps) {
  const { register, control, formState } = useFormContext()
  const { data: staticCronJobOptions } = useStaticCronJobs()

  const frequencyOptions =
    staticCronJobOptions?.frequencies.map(
      (frequency: SdkModels.StaticCronJobFrequency) => ({
        label: frequency.human_readable,
        value: frequency.value,
      })
    ) ?? []

  return (
    <>
      {loadPageError && (
        <Alert
          type="error"
          alertDescription={loadPageError}
        />
      )}
      <Text
        title="Schedule Tasks to automate your routine"
        subTitle="A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed."
      />

      <Label
        value="Name"
        help={!isEditing}
        helpValue={textDefinitions.editableName('cron job')}
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="My cron job"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label
        help
        helpValue="The actual command/script to run."
        value="Command"
      />
      <Input
        type="text"
        key="command"
        name="command"
        placeholder='echo "Painless DevOps to everyone!"'
        error={formState.errors?.command}
        inputref={register({ required: true })}
      />

      {userOptions && (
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
                options={userOptions}
                error={formState.errors?.run_as_user}
                {...controllerProps}
              />
            )}
            key="run_as_user"
            name="run_as_user"
            placeholder="Select a user"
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
          machines configurated by devopness use
          the UTC+00 timezone by default.`}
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
            placeholder="Select a frequency"
            rules={{ required: true }}
            defaultValue={null}
          />
        </>
      )}
    </>
  )
}

export { BuildingStep }
