import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkExceptions } from '@devopness/sdk-js'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team/team'
import int from 'src/utils/int'

interface RemoveTeamFormProps {
  projectId: string
  teamId: string
}

interface TeamsProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveTeamForm = ({ projectId, teamId }: RemoveTeamFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [errors, setErrors] = useState<
    SdkExceptions.ErrorResponseData | undefined
  >(undefined)
  const {
    isLoading: isLoadingTeam,
    team,
    remove,
    isRemoving,
  } = useTeam(Number(teamId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(int(projectId))
  const { profile, isLoading: isLoadingProfile } = useProfile()
  const [currentStep, setCurrentStep] = useState<number>(0)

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

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const submitForm = async ({ name }: Record<string, any>) => {
    await remove(
      Number(teamId),
      () => {
        notifySuccess(`${name} removed.`)
        backToTeamList()
      },
      (err: SdkExceptions.ErrorResponseData) => {
        setErrors(err)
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

  const isLastStep = currentStep === steppers.length - 1

  useEffect(() => {
    if (team?.name) {
      useFormMethods.setValue('name', team.name)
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
              error={errors}
              updateCurrentStep={updateStep}
              forwardButton={isLastStep ? forwardButton : undefined}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default RemoveTeamForm
