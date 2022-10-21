import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useDaemon from 'src/services/hooks/daemon'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'

interface RemoveDaemonsFormProps {
  projectId: string
  daemonId: string
}

interface DaemonProps {
  name: string
  confirmName: string
}

const RemoveDaemonsForm = ({ projectId, daemonId }: RemoveDaemonsFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const {
    isLoading: isLoadingDaemons,
    daemon,
    remove,
    isRemoving,
  } = useDaemon(Number(daemonId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(projectId)
  const { profile, isLoading: isLoadingProfile } = useProfile()

  const useFormMethods = useForm<DaemonProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToDaemonDetail = () => navigate(`../`)
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const submitForm = async () => {
    await remove(
      Number(daemonId),
      (response) => {
        notifySuccess(`Removal triggered, please wait.`)
        goToActions(response.actionId?.toString())
      },
      () => {
        backToDaemonDetail()
      }
    )
  }

  const steppers: StepperDataProps<DaemonProps>[] = [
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
    if (daemon?.name) {
      useFormMethods.setValue('name', daemon.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daemon])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToDaemonDetail()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, project, isLoadingProject, isLoadingProfile])

  return (
    <>
      {isLoadingDaemons ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<DaemonProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToDaemonDetail}
              disabledNext={!allowNext}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default RemoveDaemonsForm
