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
import useTeamsByEnvironment from 'src/services/hooks/teamsByEnvironment'
import int from 'src/utils/int'

interface RemoveTeamMembershipFormProps {
  projectId: string
  environmentId: string
  teamId: string
}

interface TeamsMembershipProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveTeamMembershipForm = ({
  projectId,
  teamId,
  environmentId,
}: RemoveTeamMembershipFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [errors, setErrors] = useState<
    SdkExceptions.ErrorResponseData | undefined
  >(undefined)
  const {
    isLoading: isLoadingTeam,
    data: team,
    unlinkTeam,
  } = useTeamsByEnvironment(Number(environmentId), 1)
  const { notifySuccess } = useNotifications()
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId)
  )
  const { profile, isLoading: isLoadingProfile } = useProfile()
  const [currentStep, setCurrentStep] = useState<number>(0)

  const useFormMethods = useForm<TeamsMembershipProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToTeamMembershipList = () => navigate(`../`)

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const submitForm = async ({ name }: Record<string, any>) => {
    await unlinkTeam(
      { environmentId: Number(environmentId), teamId: Number(teamId) },
      () => {
        notifySuccess(`${name} removed.`)
        backToTeamMembershipList()
      },
      (err: SdkExceptions.ErrorResponseData) => {
        setErrors(err)
      }
    )
  }

  const steppers: StepperDataProps<TeamsMembershipProps>[] = [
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
    const teamMembership = team?.data?.find(
      (team) => team.id === Number(teamId)
    )
    if (teamMembership?.name) {
      useFormMethods.setValue('name', teamMembership.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.created_by_user?.id !== profile?.id) {
        backToTeamMembershipList()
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
            <Steppers<TeamsMembershipProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              onCancel={backToTeamMembershipList}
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

export default RemoveTeamMembershipForm
