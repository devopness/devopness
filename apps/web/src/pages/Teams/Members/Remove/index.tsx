import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { navigateTo } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'

interface TeamMemberRemoveProps {
  teamMemberId: string
  projectId: string
  teamId: string
}

interface TeamMemberProps {
  teamMemberName: string
  teamMemberConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const TeamMemberRemove = ({
  teamId,
  teamMemberId,
  projectId,
}: TeamMemberRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingTeamMember,
    teamMember,
    isRemoving,
    remove,
  } = useTeamMember(Number(teamId), Number(teamMemberId))
  const useFormMethods = useForm<TeamMemberProps>({
    defaultValues: {
      teamMemberName: undefined,
      teamMemberConfirmName: undefined,
    },
    mode: 'onBlur',
  })
  const { notifySuccess } = useNotifications()
  const watchTeamMemberName = useFormMethods.watch('teamMemberName')
  const watchTeamMemberConfirmName = useFormMethods.watch(
    'teamMemberConfirmName'
  )

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const steppers: StepperDataProps<TeamMemberProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['teamMemberName', 'teamMemberConfirmName'],
    },
    {
      label: 'Remove',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToTeamMembersList = navigateTo(
    `/projects/${projectId}/teams/${teamId}/members`
  )

  const handleSubmit = async () => {
    await remove(
      Number(teamId),
      Number(teamMemberId),
      () => {
        notifySuccess(`${teamMember?.user.name} removed.`)
        backToTeamMembersList()
      },
      () => true
    )
  }

  useEffect(() => {
    if (teamMember?.user.name) {
      useFormMethods.setValue('teamMemberName', teamMember?.user.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teamMember])

  useEffect(() => {
    setAllowNext(watchTeamMemberConfirmName === watchTeamMemberName)
  }, [watchTeamMemberConfirmName, watchTeamMemberName])

  if (isLoadingTeamMember) {
    return (
      <Container>
        <LoadingForm ariaLabel="loading" />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<TeamMemberProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          submitting={isRemoving}
          onCancel={backToTeamMembersList}
          disabledNext={!allowNext}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default TeamMemberRemove
