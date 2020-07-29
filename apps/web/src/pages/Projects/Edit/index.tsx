import React, { useEffect, useState, ChangeEvent } from 'react'

import { navigate } from '@reach/router'

import { useForm } from 'react-hook-form'
import { useProjects } from '../../../app/redux/projects'
import { useNotifications } from '../../../app/hooks/notification'
import { useFormError } from '../../../app/hooks/useFormError'

import {
  Label,
  Input,
  Text,
  Container,
  Button
} from '../../../components/Forms'

import {
  GridButtons,
  BackButton,
  ConfirmButton,
} from './styled'

const EditProjects = () => {
  const { notifySuccess } = useNotifications()
  const [changed, setChanged] = useState<boolean>(false)
  const [submitting, setSubmitting] = useState<boolean>(false)

  const {
    changeCurrentProject,
    openedProject,
    fetchProject,
    setRequestSuccess,
    setProjectError,
    updateProject,
    successResponse,
    errors: { newProject },
  } = useProjects()

  const resetProjectError = () => setProjectError(null)

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
  } = useForm()

  useFormError(newProject, setError, resetProjectError)

  const onSubmit = (newData: Record<string, any>) => {
    changeCurrentProject({ ...newData, logo_image: null, logo_url: null })

    updateProject({ ...openedProject, ...newData })
    setSubmitting(true)
  }

  const onCancel = (event: ChangeEvent<HTMLInputElement>): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/`)
  }

  useEffect(() => {
    if (successResponse) {
      notifySuccess('Name edited with sucess!')
      setRequestSuccess(null)
      fetchProject(openedProject.id)
      setChanged(false)
    }
    setSubmitting(false)
  }, [successResponse])

  useEffect(() => {
    setValue('name', openedProject.name)
  }, [openedProject])

  useEffect(() => {
    return () => {
      openedProject && openedProject.id && fetchProject(openedProject.id)
    }
  }, [])

  return (
    <>
      <Container noTopMargin>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title={`Edit project : ${openedProject.name || ''}`}
            subTitle={`
              The project name is a important label but don’t have any
              direct effect in their modules and access if you change it.
              But we strongly suggest using the name of your web solution in it.
            `}
          />

          <Label value='Project Name' />
          <Input
            className=""
            name='name'
            type='text'
            variant='outlined'
            placeholder='Your project'
            error={errors?.name}
            defaultValue={openedProject.name}
            inputref={register({ required: true })}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              setChanged(event.target.value !== openedProject.name)
              return event
            }}
          />

          <GridButtons>
            <BackButton>
              <Button
                typeSize=""
                backgroundColor=""
                borderColor=""
                icon=""
                loading={false}
                alingEnd={false}
                color=""
                type='button'
                disabled={submitting}
                buttonType='outlinedSecondary'
                onClick={(event: ChangeEvent<HTMLInputElement>) => onCancel(event)}
              >
                CANCEL
              </Button>
            </BackButton>
            <ConfirmButton>
              <Button
                typeSize=""
                backgroundColor=""
                borderColor=""
                icon=""
                alingEnd={false}
                color=""
                onClick={(event: ChangeEvent<HTMLInputElement>) => ''}
                buttonType=""
                type='submit'
                disabled={!changed}
                loading={submitting}
              >
                SAVE
              </Button>
            </ConfirmButton>
          </GridButtons>

        </form>
      </Container>
    </>
  )
}

export default EditProjects
