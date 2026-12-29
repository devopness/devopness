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

// Match the field limits documented in the API Docs.
const MAX_COMMAND_LENGTH = 10000
const MAX_TRIGGER_COMMENT_LENGTH = 255

// TODO: replace the literal with the OsUser enum when the API exposes it for root commands.
const RUN_AS_USER_OPTIONS = [{ label: 'devopness', value: 'devopness' }]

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
        command: data.command,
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
            subTitle="The command runs non-interactively."
          />

          <Label
            value="Command"
            helpValue="Use non-interactive flags. For interactive work, connect over SSH."
          />
          <TextArea
            key="command"
            placeholder="df -h"
            error={formState.errors.command}
            // register() binds the field's input props (name, onChange, onBlur, ref)
            // to react-hook-form and runs these rules before MultiStepForm submits.
            {...register('command', {
              required: 'Enter a command to run',
              maxLength: {
                value: MAX_COMMAND_LENGTH,
                message: `Must not be greater than ${MAX_COMMAND_LENGTH} characters`,
              },
              validate: (value) =>
                value.trim().length > 0 || 'Enter a command to run',
            })}
          />

          <Label
            value="Run as user"
            helpValue="Choose the OS user that runs this command."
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
            // Same react-hook-form binding; validation errors populate formState.errors.
            {...register('trigger_comment', {
              maxLength: {
                value: MAX_TRIGGER_COMMENT_LENGTH,
                message: `Must not be greater than ${MAX_TRIGGER_COMMENT_LENGTH} characters`,
              },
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
