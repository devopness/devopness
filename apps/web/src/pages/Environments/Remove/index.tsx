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
import { useEnvironment } from 'src/services/hooks/environment/environment'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

interface RemoveEnvironmentFormProps {
  projectId: string
  environmentId: string
}

interface EnvironmentProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveEnvironmentForm = ({
  projectId,
  environmentId,
}: RemoveEnvironmentFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const {
    isLoading: isLoadingEnvironment,
    environment,
    remove,
    isRemoving,
  } = useEnvironment(Number(environmentId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(int(projectId))
  const { profile, isLoading: isLoadingProfile } = useProfile()
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [apiError, setApiError] = useState<string | undefined>(undefined)

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const useFormMethods = useForm<EnvironmentProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToEnvironmentDetails = () => navigate(`../${environmentId}`)
  const backToEnvironmentsList = () => navigate(`../`)

  const submitForm = async ({ name }: Record<string, any>) => {
    await remove(
      Number(environmentId),
      () => {
        notifySuccess(`${name} removed.`)
        backToEnvironmentsList()
      },
      (error) => {
        setApiError(error.message)
      }
    )
  }

  const steppers: StepperDataProps<EnvironmentProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['name', 'confirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep apiError={apiError} />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  useEffect(() => {
    if (environment?.name) {
      useFormMethods.setValue('name', environment.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToEnvironmentDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, isLoadingProfile])

  return (
    <>
      {isLoadingEnvironment ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<EnvironmentProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToEnvironmentDetails}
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

export default RemoveEnvironmentForm
