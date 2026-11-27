import { useEffect, useState } from 'react'
import { Alert, Input, Label, Container, Button } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { useForm } from 'react-hook-form-v7'
import ProjectHeader from 'src/components/Projects/Header'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProject from 'src/services/hooks/project'

import { CancelButton, ConfirmButton, GridButtons } from './styled'

interface EditProjectsProps {
  projectId: number
}

interface EditProjectFormData {
  name: string
}

function EditProjects({ projectId }: EditProjectsProps) {
  const navigate = useNavigate()
  const [formError, setFormError] = useState<null | {
    field: string
    apiMessage: string
  }>(null)

  const {
    data: project,
    isLoading: loading,
    modify,
    isUpdating,
    isValidating,
  } = useProject(projectId, {
    revalidateOnFocus: false,
  })
  const { triggerNotification } = useNotifications()

  const { register, handleSubmit, formState, setValue, setError } =
    useForm<EditProjectFormData>()
  const backToProjects = (): void => {
    navigate({ to: '..' })
  }

  const onSubmit: SubmitHandler<EditProjectFormData> = async ({ name }) => {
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
        const [fieldName, fieldError] = parsedError.fieldError
        if (fieldName === 'name') {
          setError(fieldName, fieldError)
        }
      }
    )
  }

  useEffect(() => {
    if (project) {
      setValue('name', project?.name)
    }
  }, [project])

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
          type="text"
          placeholder="Your project"
          disabled={isUpdating || isValidating}
          error={formState.errors?.name}
          defaultValue={project?.name}
          {...register('name', {
            required: true,
          })}
        />
        <GridButtons style={{ margin: '45px 0' }}>
          <CancelButton>
            <Button
              style={{ borderWidth: '1px' }}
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
