import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { Alert } from '@devopness/ui-react'

import ProjectHeader from '../New/ProjectHeader'
import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { Label, Input, Container, Button } from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

interface EditProjectsProps {
  projectId: number
}

function EditProjects({ projectId }: EditProjectsProps) {
  const { navigate } = useLocation()
  const [
    formError,
    setFormError,
  ] = useState<null | {
    field: string
    apiMessage: string
  }>(null)

  const {
    data: project,
    isLoading: loading,
    modify,
    isUpdating,
    isValidating,
  } = useProject(int(projectId), {
    revalidateOnFocus: false,
  })
  const { triggerNotification } = useNotifications()

  const { register, handleSubmit, formState, setValue, setError } = useForm()
  const backToProjects = (): void => {
    navigate(
      joinPaths([
        location.pathname as '/projects/:id/edit',
        '../',
      ])
    )
  }

  interface onSubmitProps {
    name: string
  }
  const onSubmit = async ({ name }: onSubmitProps) => {
    setFormError(null)
    await modify.update(
      {
        projectId,
        name,
      },
      () => {
        triggerNotification({
          resourceType: 'project',
          operation: 'edit',
        })
        backToProjects()
      },
      (error) => {
        const parsedError = parseApiError(error as Error)
        setFormError(parsedError.formError)
        setError(...parsedError.fieldError)
      }
    )
  }

  useEffect(() => {
    if (project) {
      setValue('name', project?.name)
    }
  }, [
    project,
  ])

  return (
    <Container>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError.apiMessage}
        />
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <ProjectHeader />
        <Label
          value="Name"
          helpValue={`The name of your project.`}
        />
        <Input
          name="name"
          type="text"
          placeholder="Your project"
          disabled={isUpdating || isValidating}
          error={formState.errors?.name}
          defaultValue={project?.name}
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
export type { EditProjectsProps }
