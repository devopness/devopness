import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Input, Label, FormText, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { useStaticCronJobs } from 'src/services/hooks/static/cronJobs'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'
import { textDefinitions } from 'src/utils/textDefinitions'

import CronExpressionEditor from '../../CronExpressionEditor'
import type { CronJobsFormProps, SelectOption } from '..'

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
  const { register, control, formState } = useFormContext<CronJobsFormProps>()
  const { data: staticCronJobOptions } = useStaticCronJobs()

  const frequencyOptions =
    staticCronJobOptions?.frequencies.map(
      (frequency: SdkModels.StaticCronJobFrequency) => ({
        value: frequency.value,
        label:
          getHumanReadableCronFrequency(frequency.value).value ??
          frequency.human_readable,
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
      <FormText
        title="Schedule Tasks to automate your routine"
        subTitle="A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed."
      />

      <Label
        value="Name"
        helpValue={
          !isEditing ? textDefinitions.editableName('cron job') : undefined
        }
      />
      <Input
        type="text"
        key="name"
        placeholder="My cron job"
        error={formState.errors?.name}
        {...register('name', {
          required: true,
        })}
      />

      <Label
        helpValue="The actual command/script to run."
        value="Command"
      />
      <Input
        type="text"
        key="command"
        placeholder='echo "Painless DevOps to everyone!"'
        error={formState.errors?.command}
        {...register('command', {
          required: true,
        })}
      />

      {userOptions && (
        <>
          <Label
            value="Run as"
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
            render={({ field, fieldState }) => (
              <Select
                options={userOptions}
                placeholder="Select a user"
                error={fieldState.error}
                {...field}
              />
            )}
            key="run_as_user"
            name="run_as_user"
            rules={{
              required: true,
            }}
            defaultValue={null}
          />
        </>
      )}

      {frequencyOptions && (
        <>
          <Label
            value="Frequency"
            helpValue="Set the frequency of the task using a 'Cron Expression'. You can select a predefined frequency or enter a custom cron expression."
          />
          <Controller
            control={control}
            name="pattern"
            rules={{ required: true }}
            defaultValue=""
            render={({ field, fieldState }) => (
              <CronExpressionEditor
                value={field.value || ''}
                options={frequencyOptions}
                setInputValue={field.onChange}
                fieldError={fieldState.error}
                controllerProps={{
                  name: field.name,
                  onBlur: field.onBlur,
                  ref: field.ref,
                }}
              />
            )}
          />
        </>
      )}
    </>
  )
}

export { BuildingStep }
