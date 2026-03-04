// TODO: This component is no longer used, and to be removed in a follow-up PR
import path from 'path'
import { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Alert, Input, Label } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { Button, Container, Select, Text } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'

type PublicInviteProps = {
  token: string | null
  id: string
  team: string | undefined
  project: string | undefined
}

function NewMember() {
  const { teamId, projectId } = useParams({
    from: '/projects/$projectId/teams/$teamId/invitations/add/' as any,
  })
  const methods = useForm<SdkModels.InvitationTeamCreate>({
    defaultValues: {
      type: SdkModels.TeamInvitationType.Private,
      email: '',
    },
  })
  const {
    register,
    unregister,
    handleSubmit,
    formState,
    setError,
    control,
    watch,
  } = methods

  const { notifySuccess } = useNotifications()
  const navigate = useNavigate()
  const { invitation, isSendingInvitation, mutate } = useTeam(teamId)

  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)

  const invitationType = watch('type')

  const selectOptions = [
    {
      label: 'Public - Anyone with the link can join this project',
      value: 'public',
    },
    {
      label: 'Restricted - Only the invited user can join this project',
      value: 'private',
    },
  ]

  const { data: project, isLoading: isLoadingProject } = useProject(projectId, {
    revalidateOnFocus: true,
  })
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate({
          to: path.join('/projects', String(projectId), '/environments'),
        })
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const backToInvitationsList = () =>
    navigate({
      to: path.join('/projects', String(projectId), '/teams', String(teamId)),
      hash: 'invitations',
    })

  const submitForm: SubmitHandler<SdkModels.InvitationTeamCreate> = async (
    newInvitation
  ) => {
    await invitation(
      teamId,
      newInvitation,
      ({ data }) => {
        if (newInvitation.type === 'public') {
          notifySuccess(
            'Public invite created — copy the link from the invitations list.'
          )
          mutate()
          backToInvitationsList()
          return
        }

        notifySuccess(
          `Invitation sent to ${newInvitation.email} to confirm membership. ${
            !data.created_by_user?.active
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

  const GridButtons = (...args: any) => <></>
  const CancelButton = (...args: any) => <></>
  const ConfirmButton = (...args: any) => <></>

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
                      unregister('email')
                      setFormError(null)
                    }}
                    value={selectedOption}
                    error={formState.errors?.type}
                    inputref={ref}
                    {...restProps}
                  />
                )
              }}
            />

            {invitationType === 'private' && (
              <>
                <Label value="Email" />
                <Input
                  name="email"
                  type="email"
                  placeholder={'example@mail.com'}
                  error={formState.errors?.email}
                  ref={register({
                    required: invitationType === 'private',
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
