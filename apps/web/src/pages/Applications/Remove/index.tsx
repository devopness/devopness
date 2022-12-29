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
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'

interface RemoveApplicationFormProps {
  projectId: string
  applicationId: string
  environmentId: string
  location?: string
  path?: string
  uri?: string
  navigate?: (to: string) => void
}

interface ApplicationProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveApplicationsForm = ({
  applicationId,
  environmentId,
}: RemoveApplicationFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingApplications,
    application,
    remove,
    isRemoving,
  } = useApplication(Number(applicationId))
  const { notifySuccess } = useNotifications()
  const { data: environment, isLoading: isEnvironmentLoading } =
    useEnvironment(environmentId)

  const useFormMethods = useForm<ApplicationProps>({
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

  const backToApplicationDetail = () => navigate(`../`)
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const submitForm = async () => {
    await remove(
      Number(applicationId),
      (response) => {
        notifySuccess(`Removal triggered, please wait.`)
        goToActions(response.actionId?.toString())
      },
      () => {
        backToApplicationDetail()
      }
    )
  }

  const steppers: StepperDataProps<ApplicationProps>[] = [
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
    if (application?.name) {
      useFormMethods.setValue('name', application.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [application])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    const userHasCorrectPermissionToRemove =
      environment?.current_user_permissions?.includes('application:update')

    if (!userHasCorrectPermissionToRemove && !isEnvironmentLoading) {
      backToApplicationDetail()
    }
  }, [
    backToApplicationDetail,
    environment?.current_user_permissions,
    isEnvironmentLoading,
  ])

  return (
    <>
      {isLoadingApplications ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<ApplicationProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToApplicationDetail}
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

export default RemoveApplicationsForm
