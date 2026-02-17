import { Button } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { Container, Loading, Text } from 'src/components/Forms'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useEnvironment } from 'src/services/hooks/environments'
import int from 'src/utils/int'

import { ButtonsGrid } from './index.styled'

type UnarchiveFormFields = Record<string, never>

function EnvironmentUnarchiveForm() {
  const navigate = useNavigate()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/unarchive/',
  })
  const { triggerNotification, notifyError } = useNotifications()
  const { handleSubmit } = useForm<UnarchiveFormFields>()
  const {
    data: environment,
    isLoading,
    isError,
    unarchive,
    isUnarchiving,
    mutate,
  } = useEnvironment(int(environmentId))
  const environmentName = environment?.name ?? 'Environment'

  const onSubmit: SubmitHandler<UnarchiveFormFields> = async () => {
    await unarchive(
      int(environment?.id),
      () => {
        triggerNotification({
          resourceType: 'environment',
          operation: 'unarchive',
        })
        mutate()
        navigate({
          to: '/projects/$projectId/environments',
          params: { projectId },
        })
      },
      (error) => {
        const parsedError = parseApiError(error as Error)
        notifyError(parsedError.formError.apiMessage)
      }
    )
  }

  if (isError) return <NotFound />

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  return (
    <Container>
      <Text
        title={`Unarchive environment ${environmentName}`}
        subTitle="Unarchiving an environment brings back the ability to manage its resources and run pipelines. It also restores team members access to the environment, as archived environments can only be accessed by the project owner."
      />
      <ConditionalComponent condition={!!environment?.name}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ButtonsGrid>
            <Button
              key="cancel"
              type="button"
              onClick={() =>
                navigate({
                  to: '/projects/$projectId/environments/$environmentId',
                  params: { projectId, environmentId },
                })
              }
              buttonType="outlinedSecondary"
            >
              Cancel
            </Button>
            <Button
              key="submit"
              type="submit"
              buttonType="outlinedSecondary"
              color="#FFFFFF"
              backgroundColor="#FF6666"
              borderColor="#FFFFFF"
              disabled={isUnarchiving}
            >
              Unarchive
            </Button>
          </ButtonsGrid>
        </form>
      </ConditionalComponent>
    </Container>
  )
}

export { EnvironmentUnarchiveForm }
