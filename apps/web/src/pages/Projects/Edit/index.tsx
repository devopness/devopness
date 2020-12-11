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
  CancelButton,
  ConfirmButton,
} from './styled'

const EditProjects = () => {
  const [changed, setChanged] = useState<boolean>(false)

  const {
    openedProject,
    fetchProject,
    updateProject,
    changeCurrentProject,
    resetOpenedProjectError,
    resetOpenedProjectDone
  } = useProjects()

  const { notifySuccess } = useNotifications()

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
  } = useForm()

  useFormError(openedProject.error, setError, resetOpenedProjectError)

  const onSubmit = (newData: Record<string, any>) => {
    changeCurrentProject({ ...newData })

    updateProject({ ...openedProject.data, ...newData })
  }

  const onCancel = (event: any): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/`)
  }

  useEffect(() => {
    if (openedProject.success) {
      notifySuccess('Name edited with sucess!')
      resetOpenedProjectDone()
      fetchProject(openedProject.data?.id)
      setChanged(false)
    }

  }, [openedProject.success])

  useEffect(() => {
    if (openedProject.data) {
      setValue('name', openedProject.data.name)
    }
  }, [openedProject.data])

  useEffect(() => {
    return () => {
      if (openedProject.data?.id) {
        fetchProject(openedProject.data.id)
      }
    }
  }, [])

  return (
    <>
      <Container noTopMargin>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title={`Edit project : ${openedProject.data?.name || ''}`}
            subTitle={`
              The project name is a important label but don’t have any
              direct effect in their modules and access if you change it.
              But we strongly suggest using the name of your web solution in it.
            `}
          />

          <Label value='Project Name' />
          <Input
            name='name'
            type='text'
            placeholder='Your project'
            error={errors?.name}
            defaultValue={openedProject.data?.name}
            inputref={register({ required: true })}
            onChange={(event: any) => {
              setChanged(event.target.value !== openedProject.data?.name)
              return event
            }}
          />

          <GridButtons>
            <CancelButton>
              <Button
                type='button'
                disabled={openedProject.loading}
                buttonType='outlinedSecondary'
                onClick={(event) => onCancel(event)}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type='submit'
                disabled={!changed}
                loading={openedProject.loading}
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
