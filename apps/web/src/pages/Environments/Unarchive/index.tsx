import React from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm } from 'react-hook-form'

import type { NavigateFn } from '@reach/router'
import path from 'path'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading } from 'src/components/Forms'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useEnvironments } from 'src/redux/environments'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'

type UnarchiveFormProps = {
  navigate: NavigateFn
}

type UnarchiveFormFields = {}

function UnarchiveForm({ navigate }: UnarchiveFormProps) {
  const { triggerNotification, notifyError } = useNotifications()
  const { handleSubmit } = useForm<UnarchiveFormFields>()
  const { openedEnvironment } = useEnvironments()
  const isLoading = openedEnvironment.loading
  const isError = !isLoading && !!openedEnvironment.error
  const { unarchive, isUnarchiving, mutate } = useEnvironment()
  const { location } = useLocation()
  const environmentName = openedEnvironment.data?.name ?? 'Environment'

  const onSubmit: SubmitHandler<UnarchiveFormFields> = async () => {
    await unarchive(
      int(openedEnvironment.data?.id),
      () => {
        triggerNotification({
          resourceType: 'environment',
          operation: 'unarchive',
        })
        mutate()
        navigate(path.join('..', '..'))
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
      <ConditionalComponent condition={!!openedEnvironment.data?.name}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ButtonsGrid>
            <Button
              key="cancel"
              type="button"
              onClick={() =>
                navigate(location.state?.previous_pathname ?? '..')
              }
              buttonType={ButtonType.OutlinedSecondary}
            >
              Cancel
            </Button>
            <Button
              key="submit"
              type="submit"
              buttonType={ButtonType.OutlinedSecondary}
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

export default UnarchiveForm
