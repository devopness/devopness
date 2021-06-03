import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { useProjects } from 'src/app/redux/projects'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import ProjectHearder from '../New/ProjectHearder'

import { Label, Input, Container, Button } from 'src/components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

export interface EditProjectsProps {
  projectId: number
}

const EditProjects = ({ projectId }: EditProjectsProps) => {
  const { navigate } = useLocation()

  const {
    openedProject,
    updateProject,
    resetOpenedProjectError,
  } = useProjects()

  const { notifySuccess } = useNotifications()

  const {
    register,
    handleSubmit,
    formState,
    setValue,
    setError,
    getValues,
  } = useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    openedProject.error,
    setError,
    fieldList,
    resetOpenedProjectError
  )

  const onSubmit = (newData: Record<string, any>) => {
    updateProject({ ...openedProject.data, ...newData })
  }

  const backToProjects = (): void => {
    navigate('/projects/')
  }

  useEffect(() => {
    if (openedProject.success) {
      notifySuccess('The project was successfully updated')
      backToProjects()
    }
  }, [projectId, openedProject.success])

  useEffect(() => {
    if (openedProject.data) {
      setValue('name', openedProject.data.name)
    }
  }, [openedProject.data])

  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ProjectHearder />
        <Label value="Project Name" />
        <Input
          name="name"
          type="text"
          placeholder="Your project"
          error={formState.errors?.name}
          defaultValue={openedProject.data?.name}
          inputref={register({ required: true })}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={openedProject.loading}
              buttonType="outlinedSecondary"
              onClick={backToProjects}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              loading={openedProject.data !== null && openedProject.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditProjects
