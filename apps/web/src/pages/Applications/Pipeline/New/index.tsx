import React, { useEffect, useState, ChangeEvent } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { usePipelines } from '../../../../redux/pipelines'
import { useStaticData } from '../../../../app/redux/static-data'

import {
  Container,
  Text,
  Label,
  Input,
  Select,
  Button,
} from '../../../../components/Forms'

import {
  GridButtons,
  CancelButton,
  ConfirmButton,
} from './styled'

interface SelectStaticStepOption {
  label?: string;
  value?: string;
}

const NewPipeline = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [scriptsCurrent, setScriptsCurrent] = useState<SdkModels.Script[]>([])
  const [newScriptOrder, setNewScriptOrder] = useState<number>(0)

  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const {
    pipelines,
    addPipelineToApplication,
    fetchApplicationPipelines
  } = usePipelines()

  const {
    staticData,
    fetchApplicationOptions
  } = useStaticData()

  const {
    handleSubmit,
    register,
    errors,
    control,
    watch
  } = useForm()

  const { error, success } = pipelines

  const { applications: { deployment_steps } } = staticData
  const staticSteps: SelectStaticStepOption[] | null = deployment_steps?.map((
    staticStep: SdkModels.DeploymentDefaultStep
  ) => {
    return {
      label: staticStep?.human_readable,
      value: staticStep?.value
    }
  }) || null

  const onSubmit = (newData: Record<string, any>): void => {
    addPipelineToApplication({
      source_code: newData.source_code,
      name: newData.name,
      trigger_type: SdkModels.TriggerType.After,
      trigger_event: newData.trigger_event.value,
      trigger_order: newScriptOrder
    })
    setSubmitting(true)
  }

  const onCancel = (event: any): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/pipeline/`)
  }

  const handleNewStepByTriggerEvent = (triggerEvent: string): void => {
    const scriptsInTheSameGroup = scriptsCurrent.filter(script => (script.trigger_event === triggerEvent))
    setNewScriptOrder(scriptsInTheSameGroup.length + 1)
  }

  const handleWatchTriggerEvent = watch('trigger_event')

  useEffect(() => {
    handleNewStepByTriggerEvent(handleWatchTriggerEvent?.value)
  }, [handleWatchTriggerEvent])

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/pipeline/`)
    }
    setSubmitting(false)
  }, [error, success])

  useEffect(() => {
    if (pipelines.data) {
      setScriptsCurrent(pipelines.data)
    }
  }, [pipelines.data])

  useEffect(() => {
    fetchApplicationPipelines()
  }, [])

  useEffect(() => {
    fetchApplicationOptions()
  }, [])

  return (
    <Container noTopMargin>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title='Customize your pipeline with scripts'
          subTitle={`
              Include your own scripts, order of execution and run user for automate
              your application deploy process.
            `}
        />
        <Label value='Command' />
        <Input
          type='text'
          key='source_code'
          name='source_code'
          placeholder='e.g. echo "start application" '
          error={errors?.source_code}
          inputref={register({ required: true })}
        />
        <Label value='Name' />
        <Input
          type='text'
          key='name'
          name='name'
          placeholder='Step name'
          error={errors?.name}
          inputref={register({ required: true })}
        />
        <Label
          value='Append it on'
          help
          helpValue='Your script is gonna be placed in the last position of the selected group.'
        />
        <Controller
          as={<Select />}
          key='trigger_event'
          name='trigger_event'
          options={staticSteps}
          defaultValue={null}
          error={errors?.trigger_event}
          rules={{ required: true }}
          control={control}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type='button'
              disabled={submitting}
              buttonType='outlinedSecondary'
              onClick={(event) => onCancel(event)}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type='submit' loading={submitting}>CONFIRM</Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewPipeline
