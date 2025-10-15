import { useState, useEffect } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import { Alert, Label, Input } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { PublicInviteReveal } from '../PublicInvitation/PublicInviteReveal'
import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { Text, Container, Button, Select } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useCustomTeamInvitation } from 'src/services/hooks/teams'
import type { InvitationCreatePayload } from 'src/services/hooks/teams/customTeamInvitation'
import int from 'src/utils/int'

type NewMemberPageParams = Pick<RouteParams, 'teamId' | 'projectId'>

type PublicInviteProps = {
  token: string | null
  id: string
  team: string | undefined
  project: string | undefined
}

function NewMember() {
  const { teamId, projectId } = useParams<NewMemberPageParams>()
  const methods = useForm<InvitationCreatePayload>({
    defaultValues: {
      type: 'email',
      email: '',
    },
  })
  const { register, handleSubmit, formState, setError, control, watch } =
    methods

  const { notifySuccess } = useNotifications()
  const navigate = useNavigate()
  const { invitation, isSendingInvitation, mutate } = useCustomTeamInvitation({
    teamId: Number(teamId),
  })

  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const [
    publicInvite,
    setPublicInvite,
  ] = useState<PublicInviteProps | null>(null)

  const invitationType = watch('type')

  const selectOptions = [
    {
      label: 'Public - Anyone with the link can join this project',
      value: 'public',
    },
    {
      label: 'Restricted - Only the invited user can join this project',
      value: 'email',
    },
  ]

  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(path.join('/projects', String(projectId), '/environments'))
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const backToInvitationsList = () => navigate(`../invitations`)

  const submitForm: SubmitHandler<InvitationCreatePayload> = async (
    newInvitation
  ) => {
    await invitation(
      Number(teamId),
      newInvitation,
      ({ data }) => {
        if (newInvitation.type === 'public') {
          setPublicInvite({
            token: data.token,
            team: data.team?.name,
            project: project?.name,
            id: data.id,
          })
          return
        }

        notifySuccess(
          `Invitation sent to ${newInvitation.email} to confirm membership. ${
            !data.created_by_user.active
              ? 'Unverified accounts will accept only the most recent invite!'
              : ''
          }`
        )
        mutate()
        backToInvitationsList()
      },
      (error) => {
        if (error?.errors) {
          const parsedError = parseApiError(error as Error)
          setFormError(parsedError.formError.apiMessage)
          const [
            field,
            options,
          ] = parsedError.fieldError
          if (field === 'email') {
            setError('email', options)
          }
        } else if (error.message) {
          setFormError(String(error.message))
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  if (publicInvite) {
    return (
      <Container>
        <PublicInviteReveal
          invite={publicInvite}
          onFinish={backToInvitationsList}
        />
      </Container>
    )
  }

  return (
    <Container>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}

      {isLoadingProfile || isLoadingProject ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(submitForm)}>
            <Text
              title="Invite member to team"
              subTitle="Invite new members to contribute to this project with same permissions of this team.
              Restricted email invites are private, valid to only one person. Instructions will be sent directly to their inbox.
              Public links are useful when you want to share access to this project with anyone who clicks the link and accepts the invitation."
            />

            <Label value="Invitation type" />
            <Controller
              control={control}
              name="type"
              key="type"
              rules={{
                required: true,
              }}
              render={({ ref, onChange, value, ...restProps }) => {
                const selectedOption = selectOptions.find(
                  (option) => option.value === value
                )

                return (
                  <Select
                    options={selectOptions}
                    onChange={(newValue) => {
                      const option = newValue as {
                        value: string
                        label: string
                      } | null
                      onChange(option?.value || '')
                    }}
                    value={selectedOption}
                    error={formState.errors?.type}
                    inputref={ref}
                    {...restProps}
                  />
                )
              }}
            />

            {invitationType === 'email' && (
              <>
                <Label value="Email" />
                <Input
                  name="email"
                  type="email"
                  placeholder={'example@mail.com'}
                  error={formState.errors?.email}
                  ref={register({
                    required: invitationType === 'email',
                  })}
                />
              </>
            )}

            <GridButtons>
              <CancelButton>
                <Button
                  type="button"
                  buttonType="outlinedSecondary"
                  onClick={backToInvitationsList}
                  disabled={isSendingInvitation}
                >
                  CANCEL
                </Button>
              </CancelButton>
              <ConfirmButton>
                <Button
                  type="submit"
                  disabled={isSendingInvitation}
                  loading={isSendingInvitation}
                >
                  CONFIRM
                </Button>
              </ConfirmButton>
            </GridButtons>
          </form>
        </FormProvider>
      )}
    </Container>
  )
}

export { NewMember }
export type { PublicInviteProps }
