import { Input, Label, FormText, TextArea } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { usePipelineStep } from 'src/services/hooks/pipelineSteps'

type DetailsStepFormData = {
  name: string
  command: string
}

type DetailsStepProps = {
  pipelineStep: ReturnType<typeof usePipelineStep>['data']
}

function DetailsStep({ pipelineStep }: DetailsStepProps) {
  const { formState, register } = useFormContext<DetailsStepFormData>()

  return (
    <>
      <FormText
        title={`Maximize automation with custom ${label.steps}`}
        subTitle={`
          Run your own commands as custom ${label.steps} to
          bring consistency to each deployment, reducing
          manual work performed by your team.
        `}
      />

      <Label
        value="Name"
        helpValue={`
          The name of the ${label.step}. Useful when viewing details
          of an action that executed the current pipeline
        `}
      />
      <Input
        type="text"
        placeholder={`${label.step} name`}
        error={formState.errors?.name}
        {...register('name', {
          required: true,
        })}
        defaultValue={pipelineStep?.name ?? undefined}
      />

      <Label
        value="Command"
        helpValue={`
          The command to run when executing this ${label.step}
        `}
      />
      <TextArea
        aria-label="command"
        key="command"
        placeholder='echo "start application"'
        error={formState.errors?.command}
        {...register('command', {
          required: true,
        })}
        defaultValue={pipelineStep?.command}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
