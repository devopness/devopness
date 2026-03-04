import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useTeam } from 'src/services/hooks/team'

import DetailsStep from './DetailsStep'

interface TeamFormData {
  name: string
}

interface TeamFormProps {
  urlSlug: string
  teamId?: number
  mode: 'add' | 'edit'
}

function TeamForm({ urlSlug, teamId, mode }: TeamFormProps) {
  const isEditRoute = mode === 'edit'

  const navigate = useNavigate()

  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<TeamFormData>({
    mode: 'onChange',
  })

  const {
    create,
    update,
    data: team,
    isSubmitting,
  } = useTeam(isEditRoute ? teamId : undefined)

  const navigateToTeams = () => {
    navigate({ to: '/@{$urlSlug}/teams', params: { urlSlug } })
  }

  const navigateToTheTeam = (teamId: number) => {
    navigate({ to: '/@{$urlSlug}/teams/$teamId', params: { urlSlug, teamId } })
  }

  const onSubmit = (formData: TeamFormData) => {
    if (isEditRoute && teamId) {
      update(
        {
          teamId,
          name: formData.name,
        },
        (response) => {
          triggerNotification({
            resourceType: 'team',
            operation: 'edit',
          })

          navigateToTheTeam(teamId)
        },
        (err) => {
          setFormError(err)
        }
      )
    } else {
      create(
        {
          name: formData.name,
          organizationId: urlSlug,
        },
        (response) => {
          triggerNotification({
            resourceType: 'team',
            operation: 'add',
          })

          const id = response.data.id
          navigateToTheTeam(id)
        },
        (err) => {
          setFormError(err)
        }
      )
    }
  }

  const onCancel = () => {
    if (isEditRoute && teamId) {
      navigateToTheTeam(teamId)
      return
    }

    navigateToTeams()
  }

  const steppers: StepperDataProps<TeamFormData>[] = [
    {
      label: 'Team',
      component: <DetailsStep team={team} />,
      validateFields: [
        'name',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<TeamFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export type { TeamFormData }
export { TeamForm }
