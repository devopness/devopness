import React, { useCallback, useEffect, useState } from 'react'

import { useForm } from 'react-hook-form'
import { useProjects } from '../../../app/redux/projects'
import { useNotifications } from '../../../hooks/notification'
import useFormError from '../../../hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import {
  Label,
  Input,
  Text,
  Container,
  Button,
} from '../../../components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

export interface EditProjectsProps {
  projectId: number
}

const EditProjects = ({ projectId }: EditProjectsProps) => {
  const [changed, setChanged] = useState<boolean>(false)
  const { navigate } = useLocation()

  const {
    openedProject,
    fetchProject,
    updateProject,
    changeCurrentProject,
    resetOpenedProjectError,
    resetOpenedProjectDone,
  } = useProjects()

  const { notifySuccess } = useNotifications()

  const {
    register,
    handleSubmit,
    errors,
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
    changeCurrentProject({ ...newData })

    updateProject({ ...openedProject.data, ...newData })
  }

  const onCancel = (): void => {
    navigate('/projects/')
  }

  const handleInputChange = (event: any) => {
    const isDifferent = event.target.value !== openedProject.data?.name
    setChanged(isDifferent)
  }

  useEffect(() => {
    if (openedProject.success) {
      notifySuccess('Name edited with success!')
      resetOpenedProjectDone()
      fetchProject(projectId)
      setChanged(false)
    }
  }, [
    notifySuccess,
    resetOpenedProjectDone,
    fetchProject,
    setChanged,
    projectId,
    openedProject.success,
  ])

  useEffect(() => {
    if (openedProject.data) {
      setValue('name', openedProject.data.name)
    }
  }, [openedProject.data])

  return (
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

        <Label value="Project Name" />
        <Input
          name="name"
          type="text"
          placeholder="Your project"
          error={errors?.name}
          defaultValue={openedProject.data?.name}
          inputref={register({ required: true })}
          onChange={handleInputChange}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={openedProject.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={!changed}
              loading={openedProject.loading}
            >
              SAVE
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditProjects
