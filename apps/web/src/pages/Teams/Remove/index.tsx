import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'

interface RemoveTeamFormProps {
  projectId: string
  teamId: string
}

interface TeamsProps {
  name: string
  confirmName: string
}

const RemoveTeamForm = ({ projectId, teamId }: RemoveTeamFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const {
    isLoading: isLoadingTeam,
    team,
    remove,
    isRemoving,
  } = useTeam(Number(teamId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(projectId)
  const { profile, isLoading: isLoadingProfile } = useProfile()

  const useFormMethods = useForm<TeamsProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToTeamList = () => navigate(`../`)
  const backToTeamMembersList = () => navigate(`../${teamId}/members`)

  const submitForm = async ({ name }: Record<string, any>) => {
    await remove(
      Number(teamId),
      () => {
        notifySuccess(`${name} removed`)
        backToTeamList()
      },
      () => {
        backToTeamMembersList()
      }
    )
  }

  const steppers: StepperDataProps<TeamsProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['name', 'confirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  useEffect(() => {
    if (team?.data?.name) {
      useFormMethods.setValue('name', team.data.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToTeamMembersList()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, project, isLoadingProject, isLoadingProfile])

  return (
    <>
      {isLoadingTeam ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<TeamsProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToTeamMembersList}
              disabledNext={!allowNext}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default RemoveTeamForm
