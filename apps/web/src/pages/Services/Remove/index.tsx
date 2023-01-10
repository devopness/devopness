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
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useService from 'src/services/hooks/service'
import int from 'src/utils/int'

interface RemoveServicesFormProps {
  projectId: string
  serviceId: string
}

interface ServiceProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveServiceForm = ({
  projectId,
  serviceId,
}: RemoveServicesFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingService,
    service,
    remove,
    isRemoving,
  } = useService(Number(serviceId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(int(projectId))
  const { profile, isLoading: isLoadingProfile } = useProfile()

  const useFormMethods = useForm<ServiceProps>({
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

  const backToServiceDetails = () => navigate(`../`)
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const submitForm = async () => {
    await remove(
      Number(serviceId),
      (response) => {
        notifySuccess(`Removal triggered, please wait.`)
        goToActions(response.actionId?.toString())
      },
      () => {
        backToServiceDetails()
      }
    )
  }

  const steppers: StepperDataProps<ServiceProps>[] = [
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
    if (service?.name) {
      useFormMethods.setValue('name', service.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToServiceDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, project, isLoadingProject, isLoadingProfile])

  return (
    <>
      {isLoadingService ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<ServiceProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToServiceDetails}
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

export default RemoveServiceForm
