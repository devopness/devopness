import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Input, FormText as Text } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import { useStaticCronJobs } from 'src/services/hooks/static/cronJobs'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'
import { textDefinitions } from 'src/utils/text-definitions'

import CronExpressionEditor from '../../CronExpressionEditor'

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
      <Text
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
        name="name"
        placeholder="My cron job"
        error={formState.errors?.name}
        ref={register({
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
        name="command"
        placeholder='echo "Painless DevOps to everyone!"'
        error={formState.errors?.command}
        ref={register({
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
            render={({ value, onChange, ...controllerProps }) => (
              <CronExpressionEditor
                value={value || ''}
                options={frequencyOptions}
                setInputValue={onChange}
                controllerProps={controllerProps}
              />
            )}
          />
        </>
      )}
    </>
  )
}

export { BuildingStep }
