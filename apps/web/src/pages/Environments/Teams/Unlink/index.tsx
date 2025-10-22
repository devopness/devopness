import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { useNavigate, useParams } from '@reach/router'

import { Container, Steppers, Text } from 'src/components/Forms'
import type { RouteParams } from 'src/constants/routes'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'

type UnlinkTeamMembershipPageParams = Pick<
  RouteParams,
  'environmentId' | 'teamId'
>

type UnlinkTeamMembershipFormData = Record<string, never>

function UnlinkTeamMembership() {
  const navigate = useNavigate()
  const { environmentId, teamId } = useParams<UnlinkTeamMembershipPageParams>()
  const { triggerNotification } = useNotifications()
  const { data: team, unlinkTeam, isUnlinking } = useTeam(int(teamId))
  const useFormMethods = useForm<UnlinkTeamMembershipFormData>({
    mode: 'onBlur',
  })

  const [
    formError,
    setFormError,
  ] = useState<any>(null)

  const onSubmit = () => {
    const unlinkTeamData = {
      environmentId: int(environmentId) as number,
      resourceId: int(teamId) as number,
    }

    const onSuccess: Parameters<typeof unlinkTeam>[1] = () => {
      triggerNotification({
        operation: 'unlink',
        resourceType: 'team',
      })
      navigate(`../../#teams`)
    }

    const onError: Parameters<typeof unlinkTeam>[2] = (err) => {
      setFormError(err)
    }

    unlinkTeam(unlinkTeamData, onSuccess, onError)
  }

  const onCancel = () => navigate(`../../#teams`)

  return (
    <Container noTopMargin>
      <FormProvider<UnlinkTeamMembershipFormData> {...useFormMethods}>
        <Steppers<UnlinkTeamMembershipFormData>
          useFormMethods={useFormMethods}
          steppersData={[
            {
              label: 'Unlink Team',
              component: (
                <Text
                  title={`Unlink Team: ${team?.name}`}
                  subTitle={`By removing this link, the team will no longer have access to this environment or its resources.`}
                />
              ),
              validateFields: [],
            },
          ]}
          onSubmit={onSubmit}
          submitting={isUnlinking}
          onCancel={onCancel}
          error={formError}
          confirmButton={{
            backgroundColor: getColor('red.450'),
            borderColor: getColor('white'),
            value: 'Unlink',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { UnlinkTeamMembership }
