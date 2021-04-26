import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, Controller } from 'react-hook-form'

import { usePipelines } from 'src/redux/pipelines'
import { useStaticData } from 'src/app/redux/static-data'
import useLocation from 'src/hooks/useLocation'
import {
  Container,
  Text,
  Label,
  Input,
  Select,
  Button,
} from 'src/components/Forms'
import { GridButtons, CancelButton, ConfirmButton } from './styled'

interface SelectStaticStepOption {
  label?: string
  value?: string
}

interface PipelineFormProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const PipelineForm = ({
  projectId,
  environmentId,
  applicationId,
}: PipelineFormProps) => {
  const [scriptsCurrent, setScriptsCurrent] = useState<SdkModels.Script[]>([])
  const [newScriptOrder, setNewScriptOrder] = useState<number>(0)
  const { navigate } = useLocation()
  const { pipelines, addPipelineToApplication } = usePipelines()
  const { staticData, fetchApplicationOptions } = useStaticData()

  const { handleSubmit, register, errors, control, watch } = useForm()

  const { applications } = staticData

  let staticSteps: SelectStaticStepOption[] = []

  if (applications.deployment_steps) {
    staticSteps = applications.deployment_steps.map(
      (staticStep: SdkModels.DeploymentDefaultStep) => ({
        label: staticStep.human_readable,
        value: staticStep.value,
      })
    )
  }

  const onSubmit = (newData: Record<string, any>): void => {
    addPipelineToApplication(Number(applicationId), {
      source_code: newData.source_code,
      name: newData.name,
      trigger_type: SdkModels.TriggerType.After,
      trigger_event: newData.trigger_event.value,
      trigger_order: newScriptOrder,
    })
  }

  const onCancel = (): void => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipeline/`
    )
  }

  const handleNewStepByTriggerEvent = (triggerEvent: string): void => {
    const scriptsInTheSameGroup = scriptsCurrent.filter(
      (script) => script.trigger_event === triggerEvent
    )
    setNewScriptOrder(scriptsInTheSameGroup.length + 1)
  }

  const handleWatchTriggerEvent = watch('trigger_event')

  useEffect(() => {
    if (
      handleWatchTriggerEvent &&
      Object.keys(handleWatchTriggerEvent).includes('value')
    ) {
      handleNewStepByTriggerEvent(handleWatchTriggerEvent.value)
    }
  }, [handleWatchTriggerEvent])

  useEffect(() => {
    if (pipelines.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipeline/`
      )
    }
  }, [pipelines.success])

  useEffect(() => {
    if (pipelines.data) {
      setScriptsCurrent(pipelines.data)
    }
  }, [pipelines.data])

  useEffect(() => {
    fetchApplicationOptions()
  }, [])

  return (
    <Container noTopMargin>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Customize your pipeline with scripts"
          subTitle={`
              Include your own scripts, order of execution and run user for automate
              your application deploy process.
            `}
        />
        <Label value="Name" />
        <Input
          type="text"
          key="name"
          name="name"
          placeholder="Step name"
          error={errors?.name}
          inputref={register({ required: true })}
        />
        <Label value="Command" />
        <Input
          type="text"
          key="source_code"
          name="source_code"
          placeholder='e.g. echo "start application" '
          error={errors?.source_code}
          inputref={register({ required: true })}
        />
        <Label
          value="Append it on"
          help
          helpValue="Your script is gonna be placed in the last position of the selected group."
        />
        <Controller
          as={<Select />}
          key="trigger_event"
          name="trigger_event"
          options={staticSteps}
          defaultValue={null}
          error={errors?.trigger_event}
          rules={{ required: true }}
          control={control}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={onCancel}
              disabled={pipelines.loading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={pipelines.loading}
              loading={pipelines.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default PipelineForm
