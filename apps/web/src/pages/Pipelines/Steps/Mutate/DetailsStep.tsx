import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Label, Text, Input, TextArea } from 'src/components/Forms'
import type { usePipelineStep } from 'src/services/hooks/pipelineSteps'

type DetailsStepFormData = {
  name: string
  command: string
}

type DetailsStepProps = {
  pipelineStep: ReturnType<typeof usePipelineStep>['data']
}

function DetailsStep({ pipelineStep }: DetailsStepProps) {
  const { formState, register } = useFormContext()

  return (
    <>
      <Text
        title="Maximize automation with custom pipeline steps"
        subTitle={`
          Run your own commands as custom pipeline steps to
          bring consistency to each deployment, reducing
          manual work performed by your team.
        `}
      />

      <Label
        value="Name"
        helpValue={`
          The name of the step. Useful when viewing details
          of an action that executed the current pipeline
        `}
      />
      <Input
        type="text"
        name="name"
        placeholder="Step name"
        error={formState.errors?.name}
        inputref={register({ required: true })}
        defaultValue={pipelineStep?.name}
      />

      <Label
        value="Command"
        helpValue={`
          The command to run when executing this pipeline step
        `}
      />
      <TextArea
        type="text"
        aria-label="command"
        key="command"
        name="command"
        placeholder='echo "start application"'
        error={formState.errors?.command}
        inputref={register({ required: true })}
        defaultValue={pipelineStep?.command}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
