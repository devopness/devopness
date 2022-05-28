import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import useProject from 'src/services/hooks/project'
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

  const { project, isError, loading, modify, isUpdating, isValidating } =
    useProject(projectId.toString(), { revalidateOnFocus: false })
  const { notifySuccess } = useNotifications()

  const { register, handleSubmit, formState, setValue, setError, getValues } =
    useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(isError, setError, fieldList)
  const backToProjects = (): void => {
    navigate('/projects/')
  }

  interface onSubmitProps {
    name: string
  }
  const onSubmit = async ({ name }: onSubmitProps) => {
    try {
      await modify.update(projectId, name, () => {
        notifySuccess('Project successfully updated')
        backToProjects()
      })
    } catch (error) {}
  }

  useEffect(() => {
    if (project?.data) {
      setValue('name', project?.data.name)
    }
  }, [project?.data])
  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ProjectHearder />
        <Label value="Project Name" />
        <Input
          name="name"
          type="text"
          placeholder="Your project"
          disabled={isUpdating || isValidating}
          error={formState.errors?.name}
          defaultValue={project?.data?.name}
          inputref={register({
            required: true,
          })}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={loading}
              buttonType="outlinedSecondary"
              onClick={backToProjects}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={isUpdating || isValidating}
              loading={isUpdating}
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
