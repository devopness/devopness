import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'

interface TeamMemberRemoveProps {
  teamMemberId: string
  teamId: string
}

interface TeamMemberProps {
  teamMemberName: string
  teamMemberConfirmName: string
}

const TeamMemberRemove = ({ teamId, teamMemberId }: TeamMemberRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const { isLoading: isLoadingTeamMember, teamMember } = useTeamMember(
    Number(teamId),
    Number(teamMemberId)
  )
  const useFormMethods = useForm<TeamMemberProps>({
    defaultValues: {
      teamMemberName: undefined,
      teamMemberConfirmName: undefined,
    },
    mode: 'onBlur',
  })
  const watchTeamMemberName = useFormMethods.watch('teamMemberName')
  const watchTeamMemberConfirmName = useFormMethods.watch(
    'teamMemberConfirmName'
  )
  const steppers: StepperDataProps<TeamMemberProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['teamMemberName', 'teamMemberConfirmName'],
    },
    {
      label: 'Remove',
      component: <h1>Next Step</h1>,
      validateFields: [],
    },
  ]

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
          disabledNext={!allowNext}
        />
      </FormProvider>
    </Container>
  )
}

export default TeamMemberRemove
