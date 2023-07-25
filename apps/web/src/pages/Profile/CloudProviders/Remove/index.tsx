import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { navigateTo } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useCredential from 'src/services/hooks/credential'
import int from 'src/utils/int'

interface RemoveTeamMembershipFormProps {
  credentialId: number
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

const RemoveCloudProviderForm = ({
  credentialId,
}: RemoveTeamMembershipFormProps) => {
  const { navigate } = useLocation()
  const [
    allowNext,
    setAllowNext,
  ] = useState<boolean>(false)
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)

  const { notifySuccess } = useNotifications()

  const { credential, isLoading, deleteCredential } = useCredential(
    int(credentialId)
  )
  const [
    currentStep,
    setCurrentStep,
  ] = useState<number>(0)

  const useFormMethods = useForm<TeamsMembershipProps>({
    defaultValues: {
      name: credential?.name,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToCloudProviderList = () => navigate(`../`)

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  useEffect(() => {
    if (credential?.name) {
      useFormMethods.setValue('name', credential.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    credential,
  ])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [
    watchConfirmName,
    watchName,
  ])

  const backToTeamMembersList = navigateTo(`../`)

  const submitForm = async () => {
    deleteCredential(
      credentialId,
      () => {
        notifySuccess(`${credential?.name} removed.`)
        backToTeamMembersList()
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
      validateFields: [
        'name',
        'confirmName',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  return (
    <>
      {isLoading ? (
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
              onCancel={backToCloudProviderList}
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

export default RemoveCloudProviderForm
