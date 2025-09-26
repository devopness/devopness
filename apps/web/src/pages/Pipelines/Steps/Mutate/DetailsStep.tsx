import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Input } from '@devopness/ui-react'

import { Label, Text, TextArea } from 'src/components/Forms'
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
  const { formState, register } = useFormContext()

  return (
    <>
      <Text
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
        name="name"
        placeholder={`${label.step} name`}
        error={formState.errors?.name}
        ref={register({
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
        type="text"
        aria-label="command"
        key="command"
        name="command"
        placeholder='echo "start application"'
        error={formState.errors?.command}
        inputref={register({
          required: true,
        })}
        defaultValue={pipelineStep?.command}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
