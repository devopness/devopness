import { useEffect, useState } from 'react'
import { Button, Container, Label } from '@components/Forms'
import { Alert, Input } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import ProjectHeader from 'src/components/Projects/Header'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

import { CancelButton, ConfirmButton, GridButtons } from './styled'

interface EditProjectsProps {
  projectId: number
}

function EditProjects({ projectId }: EditProjectsProps) {
  const navigate = useNavigate()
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
    navigate({ to: '..' })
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
          ref={register({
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
