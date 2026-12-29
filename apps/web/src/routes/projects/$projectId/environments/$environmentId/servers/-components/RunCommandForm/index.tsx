import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  FormText,
  Input,
  Label,
  MultiStepForm,
  Select,
  type StepperDataProps,
  TextArea,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useRunCommandServer } from 'src/services/hooks/server'

type RunCommandFormData = {
  command: string
  run_as_user: { label: string; value: string } | null
  trigger_comment?: string
}

type RunCommandFormProps = {
  projectId: string | number
  environmentId: string | number
  serverId: string | number
}

// Only the devopness OS user is available until the API allows root commands.
const RUN_AS_USER_OPTIONS = [{ label: 'devopness', value: 'devopness' }]

function RunCommandForm({
  projectId,
  environmentId,
  serverId,
}: RunCommandFormProps) {
  const navigate = useNavigate()
  const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/servers/${serverId}`
  const { run, isMutating } = useRunCommandServer()
  const [error, setError] = useState<SdkExceptions.ErrorResponseData | null>(
    null
  )
  const formMethods = useForm<RunCommandFormData>({
    mode: 'onBlur',
    defaultValues: {
      command: '',
      run_as_user: RUN_AS_USER_OPTIONS[0],
      trigger_comment: '',
    },
  })
  const { control, register, handleSubmit, formState } = formMethods

  const onSubmit: SubmitHandler<RunCommandFormData> = (data) => {
    setError(null)
    run(
      Number(serverId),
      {
        command: data.command.trim(),
        run_as_user: data.run_as_user?.value,
        trigger_comment: data.trigger_comment?.trim() || undefined,
      },
      undefined,
      (apiError) => setError(apiError)
    )
  }

  const steppersData: StepperDataProps[] = [
    {
      label: 'Run command',
      validateFields: ['command', 'run_as_user'],
      component: (
        <>
          <FormText
            title="Run a command on this server"
            subTitle="The command runs non-interactively as the devopness user. Output appears in the action log."
          />

          <Label
            value="Command"
            helpValue="Use non-interactive flags. For interactive work, connect over SSH."
          />
          <TextArea
            key="command"
            placeholder="df -h"
            error={formState.errors.command}
            {...register('command', {
              required: 'Enter a command to run',
              maxLength: {
                // Matches ServerRunCommandRequest::MAX_COMMAND_LENGTH in the API.
                value: 10000,
                message: 'Use at most 10000 characters',
              },
              validate: (value) =>
                value.trim().length > 0 || 'Enter a command to run',
            })}
          />

          <Label
            value="Run as user"
            helpValue="Commands run as the devopness user."
          />
          <Controller
            control={control}
            name="run_as_user"
            rules={{ required: true }}
            render={({ field, fieldState }) => (
              <Select
                options={RUN_AS_USER_OPTIONS}
                placeholder="Select a user"
                error={fieldState.error}
                isReadOnly
                {...field}
              />
            )}
          />

          <Label
            value="Comment (optional)"
            helpValue="Add a comment to explain why you ran this command."
          />
          <Input
            key="trigger_comment"
            type="text"
            placeholder="Checking disk space before the release"
            error={formState.errors.trigger_comment}
            {...register('trigger_comment', {
              // Matches the API's trigger_comment limit.
              maxLength: { value: 255, message: 'Use at most 255 characters' },
            })}
          />
        </>
      ),
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...formMethods}>
        <MultiStepForm
          getValues={formMethods.getValues}
          trigger={formMethods.trigger}
          setError={formMethods.setError}
          errors={formState.errors}
          clearErrors={formMethods.clearErrors}
          handleSubmit={handleSubmit}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={() => navigate({ to: resourceDetailsUrl as never })}
          submitting={isMutating}
          error={error}
          confirmButton={{ value: 'Run command' }}
        />
      </FormProvider>
    </Container>
  )
}

export { RunCommandForm }
export type { RunCommandFormProps }
