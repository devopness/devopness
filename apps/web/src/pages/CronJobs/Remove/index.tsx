import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useCronJob from 'src/services/hooks/cronJob'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

interface RemoveCronJobFormProps {
  projectId: string
  cronjobId: string
}

interface CronJobProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveCronJobForm = ({
  projectId,
  cronjobId,
}: RemoveCronJobFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingCronJob,
    cronJob,
    remove,
    isRemoving,
  } = useCronJob(Number(cronjobId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(int(projectId))
  const { profile, isLoading: isLoadingProfile } = useProfile()

  const useFormMethods = useForm<CronJobProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToCronJobDetail = () => navigate(`../`)
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const submitForm = async () => {
    await remove(
      Number(cronjobId),
      (response) => {
        notifySuccess(`Removal triggered, please wait.`)
        goToActions(response.actionId?.toString())
      },
      () => {
        backToCronJobDetail()
      }
    )
  }

  const steppers: StepperDataProps<CronJobProps>[] = [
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
    if (cronJob?.name) {
      useFormMethods.setValue('name', cronJob.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cronJob])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToCronJobDetail()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, project, isLoadingProject, isLoadingProfile])

  return (
    <>
      {isLoadingCronJob ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<CronJobProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToCronJobDetail}
              disabledNext={!allowNext}
              updateCurrentStep={updateStep}
              forwardButton={isLastStep ? forwardButton : undefined}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default RemoveCronJobForm
